## 2026-12-05 - Health endpoint
**Learning:** Worker deployments had no lightweight readiness endpoint for uptime monitors.
**Action:** Keep health output limited to boolean dependency checks and disable caching.

## 2026-12-19 - Off-platform Worker regression tests
**Learning:** `src/index.js` reads the Cloudflare `caches` global in the asset-proxy branch, so any Node-based test that reaches `/favicon.*` or `/assets/*` throws `ReferenceError: caches is not defined` unless a minimal in-memory Cache API double is installed on `globalThis.caches`. Use a `.mjs` test file so ES-module imports work without adding `"type": "module"` to package.json.
**Action:** When adding regression tests for this Worker, install doubles for edge globals (`caches`, KV namespace, `ctx.waitUntil`) and run them with `node --test tests/`.
