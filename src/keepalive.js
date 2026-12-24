'use strict';
// Nestly and Boardly share a free Supabase project that is paused when nobody uses it.
// This server is always on, so it reads from that database twice a day to keep it awake.
// The key below is the public browser key, the same one that ships in Nestly's config.js.
const RPC_URL = 'https://jxjjjhwdavfwbabynrxh.supabase.co/rest/v1/rpc/nestly_info';
const KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imp4ampqaHdkYXZmd2JhYnlucnhoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTUwODAwMDcsImV4cCI6MjExMDY1NjAwN30.YHxxVivR3zCo1ZmICJHtLsBQcWmPNFdXCLmdo7dYaO0';
const EVERY = 12 * 60 * 60 * 1000;

const last = { ok: null, at: null };

async function ping(fetchFn = fetch) {
  try {
    const res = await fetchFn(RPC_URL, {
      method: 'POST',
      headers: { apikey: KEY, Authorization: `Bearer ${KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ p_code: 'KEEPALIVE' }),
      signal: AbortSignal.timeout(20000),
    });
    last.ok = res.ok;
  } catch {
    last.ok = false;
  }
  last.at = new Date().toISOString();
  return last.ok;
}

function start() {
  ping();
  setInterval(() => ping(), EVERY).unref();
}

module.exports = { ping, start, last };
