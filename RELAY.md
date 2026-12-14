# Kalshi relay (only if Kalshi data won't load)

Kalshi may block websites from reading its data directly. If the BTC board says
"Kalshi data blocked", set up this free relay once:

1. Sign up at https://dash.cloudflare.com (free).
2. Go to **Workers & Pages → Create → Create Worker**, name it `kalshi-relay`, click **Deploy**.
3. Click **Edit code**, delete what's there, paste everything from `worker.js`, click **Deploy**.
4. Copy the worker's URL, e.g. `https://kalshi-relay.yourname.workers.dev`.
5. On the BTC board, open **Settings**, paste that URL into **Kalshi API host**, click **Save**.

The relay only passes on Kalshi's public, read-only market data. It never sees your Kalshi login.
