const STATIC_SECURITY_HEADERS = {
	// REQUIRED: Allows cross-origin requests from https://vibenvr.org to /api/stats. Do NOT remove!
	'Access-Control-Allow-Origin': '*',
	'Content-Security-Policy': `upgrade-insecure-requests; default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://cdn.jsdelivr.net; font-src https://fonts.gstatic.com https://cdn.jsdelivr.net https://frontend-cdn.perplexity.ai; img-src 'self' https://github.com https://raw.githubusercontent.com data:; connect-src 'self' https://api.cloudflare.com https://cdn.jsdelivr.net https://api.github.com; object-src 'none'; base-uri 'self'; frame-ancestors 'none'; form-action 'none';`,
	'X-Frame-Options': 'DENY',
	'X-Content-Type-Options': 'nosniff',
	'Referrer-Policy': 'strict-origin-when-cross-origin',
	'Strict-Transport-Security': 'max-age=31536000; includeSubDomains; preload',
	'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), interest-cohort=()',
	'Cross-Origin-Opener-Policy': 'same-origin',
	'X-Permitted-Cross-Domain-Policies': 'none',
	'Vary': 'Origin',
};

// ⚡ Bolt: Cache CSP template strings at module scope to prevent reallocation and template literal parsing on every request
const CSP_HTML_TEMPLATE = "upgrade-insecure-requests; default-src 'self'; script-src 'self' 'nonce-%s'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://cdn.jsdelivr.net; font-src https://fonts.gstatic.com https://cdn.jsdelivr.net https://frontend-cdn.perplexity.ai; img-src 'self' https://github.com https://raw.githubusercontent.com data:; connect-src 'self' https://api.cloudflare.com https://cdn.jsdelivr.net https://api.github.com; object-src 'none'; base-uri 'self'; frame-ancestors 'none'; form-action 'none';";

export const getSecurityContext = (isHtml = true) => {
	if (!isHtml) {
		return { nonce: null, SECURITY_HEADERS: STATIC_SECURITY_HEADERS };
	}
	const nonce = btoa(crypto.randomUUID());
	const SECURITY_HEADERS = {
		// ⚡ Bolt: Use string replacement instead of template literal to avoid re-parsing the full CSP string
		'Content-Security-Policy': CSP_HTML_TEMPLATE.replace('%s', nonce),
		'X-Frame-Options': 'DENY',
		'X-Content-Type-Options': 'nosniff',
		'Referrer-Policy': 'strict-origin-when-cross-origin',
		'Strict-Transport-Security': 'max-age=31536000; includeSubDomains; preload',
		'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), interest-cohort=()',
		'Cross-Origin-Opener-Policy': 'same-origin',
		'X-Permitted-Cross-Domain-Policies': 'none',
		'Vary': 'Origin',
	};
	return { nonce, SECURITY_HEADERS };
};