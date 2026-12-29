/**
 * Portfolio — visitor counter (Cloudflare Pages Function).
 *
 *   GET /api/visits         → counts one visit, returns { ok, visits }
 *   GET /api/visits?peek=1  → returns the current count without counting
 *
 * The count itself is kept by a small keyless counter service; this function is
 * the only place that talks to it, so the provider can be swapped without
 * touching the page. The page never breaks if this endpoint fails: it keeps the
 * last number it saw and shows the base value instead.
 *
 * BASE is the number the site starts from: the first visit reads BASE + 1.
 */

const BASE = 620;
const PROVIDER = 'https://abacus.jasoncameron.dev';
const NS = 'amr-portfolio';
const KEY = 'arvo-visits';
const TIMEOUT_MS = 6000;
const ATTEMPTS = 2;

const HEAD = {
  'content-type': 'application/json; charset=utf-8',
  'cache-control': 'no-store',
  'x-robots-tag': 'noindex, nofollow'
};
const reply = (obj, status = 200) => new Response(JSON.stringify(obj), { status, headers: HEAD });

export async function onRequestGet(context) {
  const peek = new URL(context.request.url).searchParams.has('peek');

  /* Preferred: a KV namespace bound as VISITS in the Pages project. If it is
     ever bound, the counter moves onto it with no other change. */
  const kv = context.env && context.env.VISITS;
  if (kv && typeof kv.get === 'function') {
    try {
      const cur = parseInt(await kv.get(KEY), 10);
      const n = (Number.isFinite(cur) ? cur : 0) + (peek ? 0 : 1);
      if (!peek) await kv.put(KEY, String(n));
      return reply({ ok: true, visits: BASE + n, store: 'kv' });
    } catch (e) {
      return reply({ ok: false, error: 'counter unavailable' }, 503);
    }
  }

  const url = `${PROVIDER}/${peek ? 'get' : 'hit'}/${NS}/${KEY}`;
  let lastError = 'counter unavailable';

  for (let attempt = 0; attempt < ATTEMPTS; attempt++) {
    const ctl = new AbortController();
    const timer = setTimeout(() => ctl.abort(), TIMEOUT_MS);
    try {
      const r = await fetch(url, { signal: ctl.signal, headers: { accept: 'application/json' } });
      clearTimeout(timer);

      /* a key that has never been counted reads as 0, not as an error */
      if (r.status === 404) return reply({ ok: true, visits: BASE });
      if (!r.ok) { lastError = 'upstream ' + r.status; continue; }

      const body = await r.json();
      const n = Number(body && body.value);
      if (!Number.isFinite(n) || n < 0) { lastError = 'bad payload'; continue; }

      return reply({ ok: true, visits: BASE + n });
    } catch (e) {
      clearTimeout(timer);
      lastError = 'timeout';
    }
  }

  return reply({ ok: false, error: 'counter unavailable', detail: lastError }, 503);
}
