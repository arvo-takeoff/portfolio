/**
 * ARVO portfolio — admin API (Cloudflare Pages Function).
 *
 *   GET  /api/projects   → { configured, text, sha }
 *   POST /api/projects   → { action: 'setup' | 'verify' | 'publish', ... }
 *
 * The GitHub token lives only in the environment (GITHUB_TOKEN), never in the
 * page and never in the repo. The passcode is never stored: the repo holds a
 * PBKDF2 hash of it, written by this function the first time the owner sets it.
 *
 * Nothing in here touches the public pages: it only rewrites field values
 * inside assets/js/projects.js, leaving every other byte alone.
 */

const OWNER = 'arvo-takeoff';
const REPO = 'portfolio';
const BRANCH = 'main';
const DATA_PATH = 'assets/js/projects.js';
const AUTH_PATH = 'admin/auth.json';

const ITERATIONS = 100000;           // PBKDF2-SHA256 (Workers caps at 100k)
const CATS = ['residential', 'commercial', 'execution', 'exterior'];
const MAX_TEXT = 160;                // per title / subtitle
const MIN_PASS = 8;

const HEAD = {
  'content-type': 'application/json; charset=utf-8',
  'cache-control': 'no-store',
  'x-robots-tag': 'noindex, nofollow'
};
const ok = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: HEAD });
const bad = (error, status = 400, extra = {}) => ok({ ok: false, error, ...extra }, status);

const enc = new TextEncoder();
const dec = new TextDecoder();

/* ---------------- base64 helpers (UTF-8 safe) ---------------- */
function b64e(str) {
  const b = enc.encode(str);
  let s = '';
  const CH = 0x8000;
  for (let i = 0; i < b.length; i += CH) s += String.fromCharCode.apply(null, b.subarray(i, i + CH));
  return btoa(s);
}
function b64d(b64) {
  const bin = atob(String(b64).replace(/\s+/g, ''));
  const b = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) b[i] = bin.charCodeAt(i);
  return dec.decode(b);
}

/* ---------------- passcode hashing ---------------- */
function hex(bytes) {
  let s = '';
  for (let i = 0; i < bytes.length; i++) s += bytes[i].toString(16).padStart(2, '0');
  return s;
}
async function derive(pass, saltHex, iterations) {
  const salt = new Uint8Array(saltHex.match(/.{2}/g).map(h => parseInt(h, 16)));
  const key = await crypto.subtle.importKey('raw', enc.encode(pass), { name: 'PBKDF2' }, false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', salt, iterations, hash: 'SHA-256' }, key, 256
  );
  return hex(new Uint8Array(bits));
}
function same(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) return false;
  let d = 0;
  for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
}

/* ---------------- tiny throttle (per isolate) ---------------- */
const hits = new Map();
function tooMany(ip) {
  const now = Date.now();
  let rec = hits.get(ip);
  if (!rec || now - rec.t > 10 * 60 * 1000) rec = { n: 0, t: now };
  rec.n += 1;
  hits.set(ip, rec);
  if (hits.size > 400) hits.clear();
  return rec.n > 15;
}
function clearHits(ip) { hits.delete(ip); }

/* ---------------- GitHub ---------------- */
async function gh(env, path, init = {}) {
  const res = await fetch(`https://api.github.com/repos/${OWNER}/${REPO}/${path}`, {
    ...init,
    headers: {
      authorization: `Bearer ${env.GITHUB_TOKEN}`,
      accept: 'application/vnd.github+json',
      'x-github-api-version': '2022-11-28',
      'user-agent': 'arvo-portfolio-admin',
      ...(init.headers || {})
    }
  });
  return res;
}
async function readFile(env, path) {
  const res = await gh(env, `contents/${path}?ref=${BRANCH}`);
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`read ${path}: ${res.status} ${await res.text()}`);
  const d = await res.json();
  return { sha: d.sha, text: b64d(d.content) };
}
async function writeFile(env, path, text, sha, message) {
  const body = { message, content: b64e(text), branch: BRANCH };
  if (sha) body.sha = sha;
  const res = await gh(env, `contents/${path}`, {
    method: 'PUT',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(body)
  });
  if (!res.ok) {
    const e = new Error(`write ${path}: ${res.status} ${await res.text()}`);
    e.status = res.status;
    throw e;
  }
  return res.json();
}

/* =====================================================================
   projects.js surgery — rewrite only the literals we were asked to
   change, so every other byte of the file stays exactly as it was.
   ===================================================================== */

function skipString(t, i) {
  const q = t[i];
  i++;
  while (i < t.length) {
    const c = t[i];
    if (c === '\\') { i += 2; continue; }
    if (c === q) return i + 1;
    i++;
  }
  throw new Error('unterminated string');
}
function skipComment(t, i) {
  if (t[i + 1] === '*') {
    const e = t.indexOf('*/', i + 2);
    return e < 0 ? t.length : e + 2;
  }
  const e = t.indexOf('\n', i + 2);
  return e < 0 ? t.length : e + 1;
}
function isComment(t, i) { return t[i] === '/' && (t[i + 1] === '*' || t[i + 1] === '/'); }
function isQuote(c) { return c === "'" || c === '"' || c === '`'; }

/* spans of the top-level objects inside window.PROJECTS = [ ... ] */
function projectSpans(t) {
  const m = /window\.PROJECTS\s*=\s*\[/.exec(t);
  if (!m) throw new Error('window.PROJECTS array not found');
  let i = m.index + m[0].length - 1;
  const stack = [];
  const spans = [];
  let start = -1;
  while (i < t.length) {
    const c = t[i];
    if (isQuote(c)) { i = skipString(t, i); continue; }
    if (isComment(t, i)) { i = skipComment(t, i); continue; }
    if (c === '[' || c === '{') {
      stack.push(c);
      if (stack.length === 2 && c === '{') start = i;
      i++;
      continue;
    }
    if (c === ']' || c === '}') {
      stack.pop();
      if (stack.length === 1 && c === '}' && start >= 0) { spans.push({ start, end: i }); start = -1; }
      i++;
      if (stack.length === 0) break;
      continue;
    }
    i++;
  }
  return spans;
}

/* key/value entries sitting directly in an object literal */
function entries(t, from, to) {
  const list = [];
  let i = from + 1;
  let nest = 0;
  while (i < to) {
    const c = t[i];
    if (isQuote(c)) {
      const s = i;
      const e = skipString(t, i);
      if (nest === 0) {
        let j = e;
        while (j < to && /\s/.test(t[j])) j++;
        if (t[j] === ':') { list.push({ key: t.slice(s + 1, e - 1), valueAt: j + 1 }); i = j + 1; continue; }
      }
      i = e;
      continue;
    }
    if (isComment(t, i)) { i = skipComment(t, i); continue; }
    if (/[A-Za-z_$]/.test(c) && nest === 0) {
      const s = i;
      while (i < to && /[A-Za-z0-9_$]/.test(t[i])) i++;
      const key = t.slice(s, i);
      let j = i;
      while (j < to && /\s/.test(t[j])) j++;
      if (t[j] === ':') { list.push({ key, valueAt: j + 1 }); i = j + 1; continue; }
      continue;
    }
    if (c === '{' || c === '[' || c === '(') { nest++; i++; continue; }
    if (c === '}' || c === ']' || c === ')') { nest--; i++; continue; }
    i++;
  }
  return list;
}

/* the value that starts at/after `at`, with its exact span */
function valueAt(t, at) {
  let i = at;
  while (i < t.length && /\s/.test(t[i])) i++;
  const c = t[i];
  if (isQuote(c)) return { type: 'string', quote: c, start: i, end: skipString(t, i) };
  if (c === '{' || c === '[') {
    let j = i;
    let depth = 0;
    while (j < t.length) {
      const ch = t[j];
      if (isQuote(ch)) { j = skipString(t, j); continue; }
      if (isComment(t, j)) { j = skipComment(t, j); continue; }
      if (ch === '{' || ch === '[' || ch === '(') depth++;
      if (ch === '}' || ch === ']' || ch === ')') { depth--; if (depth === 0) return { type: 'object', start: i, end: j + 1 }; }
      j++;
    }
    throw new Error('unbalanced value');
  }
  let j = i;
  while (j < t.length && !/[,\]}]/.test(t[j])) j++;
  return { type: 'other', start: i, end: j };
}

function literal(v, quote) {
  const q = quote || "'";
  const body = String(v)
    .replace(/\\/g, '\\\\')
    .replace(/\r/g, '')
    .replace(/\n/g, '\\n')
    .split(q).join('\\' + q);
  return q + body + q;
}

/* read the current values out of projects.js */
function readProjects(t) {
  const spans = projectSpans(t);
  return spans.map(sp => {
    const top = entries(t, sp.start, sp.end);
    const get = k => top.find(e => e.key === k);
    const out = { span: sp };
    const id = get('id');
    if (!id) throw new Error('project without id');
    const idv = valueAt(t, id.valueAt);
    out.id = t.slice(idv.start + 1, idv.end - 1);
    const readStr = k => {
      const e = get(k);
      if (!e) return null;
      const v = valueAt(t, e.valueAt);
      if (v.type !== 'string') return null;
      return { value: t.slice(v.start + 1, v.end - 1).replace(/\\(['"`\\])/g, '$1'), span: v };
    };
    const readPair = k => {
      const e = get(k);
      if (!e) return { ar: null, en: null };
      const v = valueAt(t, e.valueAt);
      if (v.type !== 'object') return { ar: null, en: null };
      const inner = entries(t, v.start, v.end);
      const one = lang => {
        const it = inner.find(x => x.key === lang);
        if (!it) return null;
        const sv = valueAt(t, it.valueAt);
        if (sv.type !== 'string') return null;
        return { value: t.slice(sv.start + 1, sv.end - 1).replace(/\\(['"`\\])/g, '$1'), span: sv };
      };
      return { ar: one('ar'), en: one('en') };
    };
    out.no = readStr('no');
    out.cat = readStr('cat');
    out.title = readPair('title');
    out.subtitle = readPair('subtitle');
    return out;
  });
}

function clean(v) {
  return String(v == null ? '' : v).replace(/[\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ').trim();
}

/**
 * edits: [{ id, no?, cat?, titleAr?, titleEn?, subtitleAr?, subtitleEn? }]
 * returns { text, changes: [{id, field, from, to}] }
 */
function applyEdits(t, edits) {
  const current = readProjects(t);
  const byId = new Map(current.map(p => [p.id, p]));
  const swaps = [];
  const changes = [];

  for (const edit of edits) {
    const p = byId.get(String(edit.id));
    if (!p) throw new Error(`unknown project: ${edit.id}`);

    const put = (label, span, next) => {
      if (next == null) return;
      const val = clean(next);
      const before = t.slice(span.start + 1, span.end - 1).replace(/\\(['"`\\])/g, '$1');
      if (val === before) return;
      swaps.push({ start: span.start, end: span.end, text: literal(val, span.quote) });
      changes.push({ id: p.id, field: label, from: before, to: val });
    };

    if (edit.no != null) {
      let val = clean(edit.no);
      if (!/^\d{1,2}$/.test(val)) throw new Error(`bad order number for ${p.id}`);
      val = val.padStart(2, '0');
      if (p.no) put('no', p.no.span, val);
    }
    if (edit.cat != null) {
      const val = clean(edit.cat);
      if (!CATS.includes(val)) throw new Error(`bad category for ${p.id}`);
      if (p.cat) put('cat', p.cat.span, val);
    }
    if (edit.titleAr != null && p.title.ar) put('title.ar', p.title.ar.span, edit.titleAr);
    if (edit.titleEn != null && p.title.en) put('title.en', p.title.en.span, edit.titleEn);
    if (edit.subtitleAr != null && p.subtitle.ar) put('subtitle.ar', p.subtitle.ar.span, edit.subtitleAr);
    if (edit.subtitleEn != null && p.subtitle.en) put('subtitle.en', p.subtitle.en.span, edit.subtitleEn);
  }

  swaps.sort((a, b) => b.start - a.start);
  let out = t;
  for (const s of swaps) out = out.slice(0, s.start) + s.text + out.slice(s.end);
  return { text: out, changes };
}

/* ===================================================================== */

async function loadAuth(env) {
  const file = await readFile(env, AUTH_PATH);
  if (!file) return null;
  try { return { file, data: JSON.parse(file.text) }; } catch { return null; }
}

async function checkPass(env, pass) {
  const auth = await loadAuth(env);
  if (!auth) return { state: 'unconfigured' };
  if (!pass || typeof pass !== 'string') return { state: 'bad' };
  const h = await derive(pass, auth.data.salt, auth.data.iter || ITERATIONS);
  return { state: same(h, auth.data.hash) ? 'ok' : 'bad' };
}

export async function onRequestGet({ env }) {
  if (!env.GITHUB_TOKEN) return bad('server not configured: missing GITHUB_TOKEN', 500);
  try {
    const [data, auth] = await Promise.all([readFile(env, DATA_PATH), loadAuth(env)]);
    if (!data) return bad('projects.js missing in repo', 500);
    return ok({ ok: true, configured: !!auth, text: data.text, sha: data.sha });
  } catch (e) {
    return bad(String(e.message || e), 502);
  }
}

export async function onRequestPost({ request, env }) {
  if (!env.GITHUB_TOKEN) return bad('server not configured: missing GITHUB_TOKEN', 500);

  const ip = request.headers.get('cf-connecting-ip') || 'unknown';
  if (tooMany(ip)) return bad('too many attempts, try again later', 429);

  let body;
  try { body = await request.json(); } catch { return bad('bad json'); }
  const action = body && body.action;

  /* ---- first run: the owner sets his own passcode ---- */
  if (action === 'setup') {
    const existing = await loadAuth(env);
    if (existing) return bad('already set up', 409);

    const pass = String(body.passcode || '');
    const code = String(body.setupCode || '');
    const expect = String(env.ADMIN_SETUP_CODE || '');
    if (!expect) return bad('server not configured: missing ADMIN_SETUP_CODE', 500);
    if (!same(code.trim(), expect)) return bad('wrong setup code', 403);
    if (pass.length < MIN_PASS) return bad(`passcode must be at least ${MIN_PASS} characters`);

    const salt = hex(crypto.getRandomValues(new Uint8Array(16)));
    const hash = await derive(pass, salt, ITERATIONS);
    const record = { v: 1, alg: 'PBKDF2-SHA256', iter: ITERATIONS, salt, hash, setAt: new Date().toISOString() };
    try {
      await writeFile(env, AUTH_PATH, JSON.stringify(record, null, 2) + '\n', null,
        'admin: set access passcode');
    } catch (e) {
      return bad(String(e.message || e), 502);
    }
    clearHits(ip);
    return ok({ ok: true, configured: true });
  }

  /* ---- check the passcode without writing anything ---- */
  if (action === 'verify') {
    const r = await checkPass(env, body.passcode);
    if (r.state === 'unconfigured') return bad('not set up yet', 409, { configured: false });
    if (r.state !== 'ok') return bad('wrong passcode', 401);
    clearHits(ip);
    return ok({ ok: true });
  }

  /* ---- save + publish ---- */
  if (action === 'publish') {
    const r = await checkPass(env, body.passcode);
    if (r.state === 'unconfigured') return bad('not set up yet', 409, { configured: false });
    if (r.state !== 'ok') return bad('wrong passcode', 401);

    const edits = Array.isArray(body.edits) ? body.edits : [];
    if (!edits.length) return bad('nothing to change');
    for (const e of edits) {
      for (const k of ['titleAr', 'titleEn', 'subtitleAr', 'subtitleEn']) {
        if (e[k] != null && clean(e[k]).length > MAX_TEXT) return bad(`text too long (${k})`);
      }
      if (e.titleAr != null && !clean(e.titleAr)) return bad('title cannot be empty');
      if (e.titleEn != null && !clean(e.titleEn)) return bad('title cannot be empty');
    }

    let attempt = 0;
    while (attempt < 2) {
      attempt++;
      let applied;
      try {
        const data = await readFile(env, DATA_PATH);
        if (!data) return bad('projects.js missing in repo', 500);
        applied = applyEdits(data.text, edits);
        applied.sha = data.sha;
      } catch (e) {
        return bad(String(e.message || e), 400);
      }
      try {
        const { text, changes } = applied;
        const data = { sha: applied.sha };
        if (!changes.length) return ok({ ok: true, changed: 0, changes: [], text });
        const lines = changes.map(c => `${c.id} ${c.field}`).join(', ');
        const res = await writeFile(env, DATA_PATH, text, data.sha,
          `content: update ${changes.length} field${changes.length > 1 ? 's' : ''} (${lines})`);
        clearHits(ip);
        return ok({
          ok: true,
          changed: changes.length,
          changes,
          commit: res.commit && { sha: res.commit.sha, url: res.commit.html_url },
          text
        });
      } catch (e) {
        if (e.status === 409 && attempt < 2) continue;   // file changed under us: re-read once
        return bad(String(e.message || e), 502);
      }
    }
    return bad('could not save, try again', 502);
  }

  return bad('unknown action');
}
