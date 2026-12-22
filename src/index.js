import { getSecurityContext } from './security.js';
import { handleIngestion } from './ingest.js';
import { handleApiStats } from './api.js';
import { getDashboardHtml } from './dashboard.js';
import { handleAssets } from './assets.js';
import { handleHealth } from './health.js';

export default {
	async fetch(request, env, ctx) {
		try {
			const url = new URL(request.url);

			// Handle proxying under /telemetry prefix (e.g. vibenvr.org/telemetry)
			let prefix = '';
			if (url.pathname === '/telemetry' || url.pathname === '/telemetry/') {
				prefix = '/telemetry';
				url.pathname = '/';
			} else if (url.pathname.startsWith('/telemetry/')) {
				prefix = '/telemetry';
				// ⚡ Bolt: Use .substring(10) instead of regex replacement for string manipulation
				// to avoid regex engine overhead on hot request paths when the prefix length is known.
				url.pathname = url.pathname.substring(10);
			}

			// 0. Security Setup
			const isHtml = (url.pathname === '/dashboard' || url.pathname === '/');
			const { nonce, SECURITY_HEADERS } = getSecurityContext(isHtml);

			// Handle CORS preflight
			if (request.method === 'OPTIONS') {
				return new Response(null, {
					headers: {
						...SECURITY_HEADERS,
						'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
						'Access-Control-Allow-Headers': 'Content-Type, Authorization',
						'Cache-Control': 'no-cache, no-store, must-revalidate',
					},
				});
			}

			// 1. TELEMETRY INGESTION ENDPOINT
			if (url.pathname === '/telemetry' || url.pathname === '/telemetry.png' || url.pathname === '/site-telemetry.png') {
				if (request.method !== 'GET') {
					return new Response('Method Not Allowed', { status: 405, headers: { ...SECURITY_HEADERS, 'Content-Type': 'text/plain;charset=UTF-8', 'Cache-Control': 'no-store, no-cache, must-revalidate' } });
				}
				return handleIngestion(request, url, env, ctx, SECURITY_HEADERS);
			}

			// 2. Health endpoint for uptime monitors and deployment checks.
			if (url.pathname === '/health' || url.pathname === '/healthz') {
				if (request.method !== 'GET') {
					return new Response('Method Not Allowed', { status: 405, headers: { ...SECURITY_HEADERS, 'Content-Type': 'text/plain;charset=UTF-8', 'Cache-Control': 'no-store, no-cache, must-revalidate' } });
				}
				return handleHealth(env, SECURITY_HEADERS);
			}

			// 3. DASHBOARD PUBLIC API
			if (url.pathname === '/api/stats') {
				if (request.method !== 'GET') {
					return new Response('Method Not Allowed', { status: 405, headers: { ...SECURITY_HEADERS, 'Content-Type': 'text/plain;charset=UTF-8', 'Cache-Control': 'no-store, no-cache, must-revalidate' } });
				}
				const cache = caches.default;

				// 🛡️ Sentinel: Normalize cache key to prevent Cache-Busting DoS
				// Attackers could append random query strings (?rnd=1) to force cache misses
				// which would cause heavy SQL queries to be executed for every request.
				// ⚡ Bolt: Optimize cache key generation string parsing by using indexOf and substring
				// instead of split to prevent unnecessary array allocations
				const qIdx = request.url.indexOf('?');
				const cacheKeyStr = qIdx !== -1 ? request.url.substring(0, qIdx) : request.url;
				const cacheRequest = new Request(cacheKeyStr, request);

				const cachedResponse = await cache.match(cacheRequest);
				if (cachedResponse) {
					return cachedResponse;
				}
				const response = await handleApiStats(env, SECURITY_HEADERS);
				if (response.status === 200) {
					// Clone the response so it can be cached and returned
					ctx.waitUntil(cache.put(cacheRequest, response.clone()));
				}
				return response;
			}

			// 3b. DOCKER PULLS PROXY API (cached 1h, avoids CORS/rate-limit)
			if (url.pathname === '/api/docker-pulls') {
				if (request.method !== 'GET') {
					return new Response('Method Not Allowed', { status: 405, headers: { ...SECURITY_HEADERS, 'Content-Type': 'text/plain;charset=UTF-8', 'Cache-Control': 'no-store, no-cache, must-revalidate' } });
				}
				const cache = caches.default;
				const qIdx = request.url.indexOf('?');
				const cacheKeyStr = qIdx !== -1 ? request.url.substring(0, qIdx) : request.url;
				const cacheRequest = new Request(cacheKeyStr, request);
				const cachedResponse = await cache.match(cacheRequest);
				if (cachedResponse) {
					return cachedResponse;
				}
				let payload = null;
				const dhRes = await fetch('https://hub.docker.com/v2/repositories/spupuz/vibenvr-backend/', {
					headers: {
						'Accept': 'application/json',
						'User-Agent': 'VibeNVR-Telemetry-Worker/1.0 (+https://vibenvr.org)',
					},
					signal: AbortSignal.timeout(5000),
				});
				if (dhRes.ok) {
					const dhData = await dhRes.json();
					if (typeof dhData.pull_count === 'number') {
						payload = { pull_count: dhData.pull_count };
					}
				} else {
					console.warn('Docker Hub upstream error:', dhRes.status);
				}
				// Fallback to Shields.io JSON endpoint when Docker Hub rate-limits Cloudflare IPs (429)
				if (!payload) {
					const shRes = await fetch('https://img.shields.io/docker/pulls/spupuz/vibenvr-backend.json', {
						headers: {
							'Accept': 'application/json',
							'User-Agent': 'VibeNVR-Telemetry-Worker/1.0 (+https://vibenvr.org)',
						},
						signal: AbortSignal.timeout(5000),
					});
					if (shRes.ok) {
						const shData = await shRes.json();
						const val = shData.message || shData.value;
						if (typeof val === 'string' && val.trim()) {
							payload = { pull_count: null, display: val.trim() };
						}
					} else {
						console.warn('Shields.io fallback error:', shRes.status);
					}
				}
				if (!payload) {
					return new Response(JSON.stringify({ error: 'Upstream unavailable', status: dhRes.status }), {
						status: 502,
						headers: { ...SECURITY_HEADERS, 'Content-Type': 'application/json;charset=UTF-8', 'Cache-Control': 'no-store' },
					});
				}
				const out = new Response(JSON.stringify(payload), {
					status: 200,
					headers: { ...SECURITY_HEADERS, 'Content-Type': 'application/json;charset=UTF-8', 'Cache-Control': 'public, max-age=3600' },
				});
				ctx.waitUntil(cache.put(cacheRequest, out.clone()));
				return out;
			}

			// 3. HTML DASHBOARD PAGE
			if (url.pathname === '/dashboard' || url.pathname === '/') {
				if (request.method !== 'GET') {
					return new Response('Method Not Allowed', { status: 405, headers: { ...SECURITY_HEADERS, 'Content-Type': 'text/plain;charset=UTF-8', 'Cache-Control': 'no-store, no-cache, must-revalidate' } });
				}
				const htmlTemplate = getDashboardHtml(nonce, prefix);
				return new Response(htmlTemplate, {
					headers: {
						...SECURITY_HEADERS,
						'Content-Type': 'text/html;charset=UTF-8',
						'Cache-Control': 'no-cache, no-store, must-revalidate',
					},
				});
			}

			// Assets Proxy
			if (url.pathname.startsWith('/assets/') || url.pathname === '/favicon.ico' || url.pathname === '/favicon.png' || url.pathname === '/favicon.svg') {
				if (request.method !== 'GET') {
					return new Response('Method Not Allowed', { status: 405, headers: { ...SECURITY_HEADERS, 'Content-Type': 'text/plain;charset=UTF-8', 'Cache-Control': 'no-store, no-cache, must-revalidate' } });
				}
				const cache = caches.default;

				// 🛡️ Sentinel: Normalize cache key to prevent Cache-Busting DoS
				// ⚡ Bolt: Optimize cache key generation string parsing by using indexOf and substring
				// instead of split to prevent unnecessary array allocations
				const qIdx = request.url.indexOf('?');
				const cacheKeyStr = qIdx !== -1 ? request.url.substring(0, qIdx) : request.url;
				const cacheRequest = new Request(cacheKeyStr, request);

				const cachedResponse = await cache.match(cacheRequest);
				if (cachedResponse) {
					return cachedResponse;
				}
				const assetResponse = await handleAssets(url, SECURITY_HEADERS);
				if (assetResponse && assetResponse.status === 200) {
					ctx.waitUntil(cache.put(cacheRequest, assetResponse.clone()));
				}
				if (assetResponse) return assetResponse;
			}

			// Fallback for unknown routes
			return new Response("Not Found", { status: 404, headers: { ...SECURITY_HEADERS, 'Content-Type': 'text/plain;charset=UTF-8', 'Cache-Control': 'no-store, no-cache, must-revalidate' } });

		} catch (error) {
			console.error("Unhandled Error:", error);
			// 🛡️ Sentinel: Global error handler to prevent stack trace leaks
			const fallbackHeaders = getSecurityContext(false).SECURITY_HEADERS;
			return new Response("Internal Server Error", {
				status: 500,
				headers: { ...fallbackHeaders, 'Content-Type': 'text/plain;charset=UTF-8', 'Cache-Control': 'no-store, no-cache, must-revalidate' }
			});
		}
	},
};
