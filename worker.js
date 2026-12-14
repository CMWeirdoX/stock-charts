// Cloudflare Worker: read-only relay for Kalshi's public market data.
// Lets the BTC board read Kalshi from a browser. Only GET requests to /trade-api/v2/ are passed on.
export default {
  async fetch(req) {
    const cors = { 'access-control-allow-origin': '*', 'access-control-allow-methods': 'GET, OPTIONS' };
    if (req.method === 'OPTIONS') return new Response(null, { headers: cors });
    const u = new URL(req.url);
    if (req.method !== 'GET' || !u.pathname.startsWith('/trade-api/v2/')) {
      return new Response('Not found', { status: 404, headers: cors });
    }
    const r = await fetch('https://api.elections.kalshi.com' + u.pathname + u.search, {
      headers: { accept: 'application/json' }
    });
    const h = new Headers(r.headers);
    for (const [k, v] of Object.entries(cors)) h.set(k, v);
    return new Response(r.body, { status: r.status, headers: h });
  }
};
