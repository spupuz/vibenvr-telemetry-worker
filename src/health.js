// Keep health responses useful for monitoring without revealing secret values.
export const getHealthStatus = env => ({
  status: 'ok',
  service: 'vibenvr-telemetry',
  checks: {
    analytics: Boolean(env.ACCOUNT_ID && env.API_TOKEN),
    storage: Boolean(env.VIBENVR_IDS),
  },
});

export const handleHealth = (env, SECURITY_HEADERS) =>
  new Response(JSON.stringify(getHealthStatus(env)), {
    status: 200,
    headers: {
      ...SECURITY_HEADERS,
      'Content-Type': 'application/json;charset=UTF-8',
      'Cache-Control': 'no-store, no-cache, must-revalidate',
    },
  });
