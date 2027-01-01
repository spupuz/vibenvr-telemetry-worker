// Regression coverage for the Worker's public routing contract.
// Dependency-free: uses the Node.js built-in test runner (`node --test tests/`).
import test from "node:test";
import assert from "node:assert/strict";
import worker from "../src/index.js";

// Minimal doubles for the Cloudflare edge globals the Worker relies on.
// They mirror the real shapes so tests never need a live Cloudflare account.
const kvStore = new Map();
const cacheStore = new Map();
globalThis.caches = {
	default: {
		match: async (req) => cacheStore.get(req.url),
		put: async (req, res) => {
			cacheStore.set(req.url, res);
		},
	},
};

const env = {
	ACCOUNT_ID: "test-account",
	API_TOKEN: "test-token",
	VIBENVR_IDS: {
		get: async (key) => kvStore.get(key) ?? null,
		put: async (key, value) => {
			kvStore.set(key, value);
		},
	},
	VIBENVR_USAGE: { writeDataPoint: () => {} },
	VIBENVR_SITE_USAGE: { writeDataPoint: () => {} },
};
const ctx = {
	waitUntil: (promise) => Promise.resolve(promise).catch(() => {}),
};

const dispatch = (path, method = "GET") =>
	worker.fetch(
		new Request(`https://telemetry.example${path}`, { method }),
		env,
		ctx,
	);

test("GET /health reports service status", async () => {
	const res = await dispatch("/health");
	assert.equal(res.status, 200);
	const body = await res.json();
	assert.equal(body.status, "ok");
	assert.equal(body.service, "vibenvr-telemetry");
	assert.equal(body.checks.analytics, true);
	assert.equal(body.checks.storage, true);
});

test("non-GET methods are rejected on read-only endpoints", async () => {
	for (const path of ["/health", "/dashboard", "/telemetry.png"]) {
		const res = await dispatch(path, "POST");
		assert.equal(res.status, 405, `${path} should reject POST`);
	}
});

test("GET / serves dashboard HTML with a per-request CSP nonce", async () => {
	const res = await dispatch("/");
	assert.equal(res.status, 200);
	assert.match(res.headers.get("content-type"), /^text\/html/);
	assert.match(await res.text(), /<html[\s>]/i);
	assert.match(
		res.headers.get("content-security-policy"),
		/nonce-[A-Za-z0-9+/=]+/,
	);
});

test("GET /telemetry.png rejects malformed instance ids", async () => {
	const res = await dispatch("/telemetry.png?instance_id=short");
	assert.equal(res.status, 400);
});

test("GET /telemetry.png accepts a valid id and returns the tracking pixel", async () => {
	const res = await dispatch(
		"/telemetry.png?instance_id=abcdefghijklmnop&cpu=4&cameras=3",
	);
	assert.equal(res.status, 200);
	assert.equal(res.headers.get("content-type"), "image/png");
	const bytes = new Uint8Array(await res.arrayBuffer());
	assert.deepEqual(
		Array.from(bytes.slice(0, 8)),
		[0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a],
	);
});

test("GET /site-telemetry.png accepts a valid visitor id", async () => {
	const res = await dispatch(
		"/site-telemetry.png?visitor_id=visitor123&path=%2Fhome",
	);
	assert.equal(res.status, 200);
	assert.equal(res.headers.get("content-type"), "image/png");
});

test("the /telemetry proxy prefix is normalised before routing", async () => {
	const res = await dispatch(
		"/telemetry/telemetry.png?instance_id=abcdefghijklmnop",
	);
	assert.equal(res.status, 200);
	assert.equal(res.headers.get("content-type"), "image/png");
});

test("GET /favicon.svg serves the inline SVG icon", async () => {
	const res = await dispatch("/favicon.svg");
	assert.equal(res.status, 200);
	assert.match(res.headers.get("content-type"), /^image\/svg\+xml/);
	assert.match(await res.text(), /<svg/);
});

test("OPTIONS returns a CORS preflight response", async () => {
	const res = await dispatch("/api/stats", "OPTIONS");
	assert.equal(res.status, 200);
	assert.equal(res.headers.get("access-control-allow-origin"), "*");
	assert.match(res.headers.get("access-control-allow-methods"), /GET/);
});

test("unknown routes return 404", async () => {
	const res = await dispatch("/does-not-exist");
	assert.equal(res.status, 404);
});
