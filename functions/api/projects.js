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

/* ---------------- one atomic commit for many files (Git Data API) ---------------- */
async function headSha(env) {
  const r = await gh(env, `git/ref/heads/${BRANCH}`);
  if (!r.ok) throw new Error(`ref ${r.status}`);
  return (await r.json()).object.sha;
}
async function commitTreeSha(env, sha) {
  const r = await gh(env, `git/commits/${sha}`);
  if (!r.ok) throw new Error(`commit ${r.status}`);
  return (await r.json()).tree.sha;
}
async function commitFiles(env, files, message) {
  // files: [{ path, text }] or [{ path, b64 }]
  const head = await headSha(env);
  const baseTree = await commitTreeSha(env, head);
  const tree = [];
  for (const f of files) {
    if (f.b64) {
      const b = await gh(env, 'git/blobs', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ content: f.b64, encoding: 'base64' })
      });
      if (!b.ok) throw new Error(`blob ${f.path}: ${b.status} ${await b.text()}`);
      tree.push({ path: f.path, mode: '100644', type: 'blob', sha: (await b.json()).sha });
    } else {
      tree.push({ path: f.path, mode: '100644', type: 'blob', content: f.text });
    }
  }
  const t = await gh(env, 'git/trees', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ base_tree: baseTree, tree })
  });
  if (!t.ok) throw new Error(`tree ${t.status} ${await t.text()}`);
  const treeSha = (await t.json()).sha;
  const c = await gh(env, 'git/commits', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ message, tree: treeSha, parents: [head] })
  });
  if (!c.ok) throw new Error(`commit ${c.status} ${await c.text()}`);
  const commit = await c.json();
  const u = await gh(env, `git/refs/heads/${BRANCH}`, {
    method: 'PATCH',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ sha: commit.sha })
  });
  if (!u.ok) throw new Error(`ref update ${u.status} ${await u.text()}`);
  return { sha: commit.sha, html_url: commit.html_url || `https://github.com/${OWNER}/${REPO}/commit/${commit.sha}` };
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
function qq(v) { return literal(clean(v), "'"); }
function pairLiteral(ar, en) { return `{ ar: ${qq(ar)}, en: ${qq(en)} }`; }

const SIZES = "'(max-width: 760px) 92vw, (max-width: 1300px) 88vw, 1200px'";

function coverLiteral(c, titleAr, titleEn) {
  return [
    '{',
    `      src: ${qq(c.src)},`,
    `      srcset: ${qq(c.srcset)},`,
    `      sizes: ${SIZES},`,
    `      width: ${c.width}, height: ${c.height},`,
    `      alt: ${pairLiteral(titleAr + ' — صورة من المشروع', titleEn + ' — project image')}`,
    '    }'
  ].join('\n');
}
function galleryEntryLiteral(g, titleAr, titleEn) {
  return [
    '      {',
    `        src: ${qq(g.src)}, width: ${g.width}, height: ${g.height},`,
    `        alt: ${pairLiteral(titleAr + ' — صورة من المشروع', titleEn + ' — project image')}`,
    '      }'
  ].join('\n');
}
function galleryLiteral(list, titleAr, titleEn) {
  if (!list || !list.length) return '[]';
  return '[\n' + list.map(g => galleryEntryLiteral(g, titleAr, titleEn)).join(',\n') + '\n    ]';
}
function projectLiteral(p) {
  const gal = galleryLiteral(p.gallery || [], p.titleAr, p.titleEn);
  const ovAr = (p.overviewAr || []).map(x => qq(x)).join(', ');
  const ovEn = (p.overviewEn || []).map(x => qq(x)).join(', ');
  const spec = p.spec || {};
  return [
    '  {',
    `    id: ${qq(p.id)},`,
    `    no: ${qq(p.no)},`,
    `    cat: ${qq(p.cat)},`,
    "    status: 'published',",
    '    featured: false,',
    `    title: ${pairLiteral(p.titleAr, p.titleEn)},`,
    `    subtitle: ${pairLiteral(p.subtitleAr, p.subtitleEn)},`,
    `    cover: ${coverLiteral(p.cover, p.titleAr, p.titleEn)},`,
    `    gallery: ${gal},`,
    '    overview: {',
    `      ar: [${ovAr}],`,
    `      en: [${ovEn}]`,
    '    },',
    '    spec: {',
    '      client: null,',
    `      year: ${qq(spec.year || '')},`,
    `      category: ${pairLiteral(p.subtitleAr, p.subtitleEn)},`,
    `      area: ${spec.areaAr || spec.areaEn ? pairLiteral(spec.areaAr || '', spec.areaEn || '') : 'null'},`,
    '      tools: null,',
    `      location: ${spec.locationAr || spec.locationEn ? pairLiteral(spec.locationAr || '', spec.locationEn || '') : 'null'}`,
    '    }',
    '  }'
  ].join('\n');
}
function projectComment(p) {
  const title = clean(p.titleEn || p.titleAr || p.id);
  const line = clean(p.subtitleEn || p.subtitleAr || '');
  return [
    '  /* ---------------------------------------------------------------------',
    `     PROJECT ${clean(p.no)} — ${title}`,
    `     ${line}`,
    '     --------------------------------------------------------------------- */'
  ].join('\n');
}
function slugify(v) {
  return clean(v).toLowerCase().replace(/[^a-z0-9\u0600-\u06FF]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 48);
}

/**
 * edits:  [{ id, no?, cat?, titleAr?, titleEn?, subtitleAr?, subtitleEn?, cover?, gallery? }]
 * adds:   [ project ]
 * deletes:[ id ]
 * returns { text, changes: [{id, field, from, to}] }
 */
function applyEdits(t, edits, adds, deletes) {
  const current = readProjects(t);
  const byId = new Map(current.map(p => [p.id, p]));
  const swaps = [];
  const changes = [];

  for (const edit of edits || []) {
    const p = byId.get(String(edit.id));
    if (!p) throw new Error(`unknown project: ${edit.id}`);

    const put = (label, span, next, quote) => {
      if (next == null) return;
      const val = clean(next);
      const before = t.slice(span.start + 1, span.end - 1).replace(/\\(['"`\\])/g, '$1');
      if (val === before) return;
      swaps.push({ start: span.start, end: span.end, text: literal(val, quote || span.quote) });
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

    if (edit.cover) {
      const cov = byId.get(String(edit.id));
      const entry = entries(t, cov.span.start, cov.span.end).find(e => e.key === 'cover');
      if (!entry) throw new Error(`no cover block for ${p.id}`);
      const span = valueAt(t, entry.valueAt);
      const titleAr = clean(edit.titleAr != null ? edit.titleAr : (cov.title.ar ? cov.title.ar.value : ''));
      const titleEn = clean(edit.titleEn != null ? edit.titleEn : (cov.title.en ? cov.title.en.value : ''));
      swaps.push({ start: span.start, end: span.end, text: coverLiteral(edit.cover, titleAr, titleEn) });
      changes.push({ id: p.id, field: 'cover', from: '', to: edit.cover.src });
    }
    if (edit.gallery) {
      const g = byId.get(String(edit.id));
      const entry = entries(t, g.span.start, g.span.end).find(e => e.key === 'gallery');
      if (!entry) throw new Error(`no gallery block for ${p.id}`);
      const span = valueAt(t, entry.valueAt);
      const titleAr = clean(edit.titleAr != null ? edit.titleAr : (g.title.ar ? g.title.ar.value : ''));
      const titleEn = clean(edit.titleEn != null ? edit.titleEn : (g.title.en ? g.title.en.value : ''));
      swaps.push({ start: span.start, end: span.end, text: galleryLiteral(edit.gallery, titleAr, titleEn) });
      changes.push({ id: p.id, field: 'gallery', from: '', to: String(edit.gallery.length) + ' images' });
    }
  }

  let out = t;
  swaps.sort((a, b) => b.start - a.start);
  for (const s of swaps) out = out.slice(0, s.start) + s.text + out.slice(s.end);

  /* ---- deletes: drop the object together with its comment ---- */
  for (const id of deletes || []) {
    const spans = projectSpans(out);
    const list = readProjects(out);
    if (spans.length <= 1) throw new Error('cannot delete the last project');
    const i = list.findIndex(p => p.id === String(id));
    if (i < 0) throw new Error(`unknown project: ${id}`);
    const arrStart = out.indexOf('[', out.search(/window\.PROJECTS\s*=\s*\[/));
    const arrEnd = out.lastIndexOf(']');
    const obj = spans[i];
    let after = obj.end + 1;
    while (after < out.length && /\s/.test(out[after])) after++;
    const comma = out[after] === ',' ? after + 1 : obj.end + 1;
    const head = i === 0 ? out.slice(0, arrStart + 1) : out.slice(0, spans[i - 1].end + 1) + ',';
    out = head + out.slice(comma);
    changes.push({ id: String(id), field: 'deleted', from: list[i].title && list[i].title.ar ? list[i].title.ar.value : String(id), to: '' });
  }
  if (deletes && deletes.length) {
    const tailAt = out.lastIndexOf(']');
    const beforeTail = out.slice(0, tailAt).replace(/\s+$/, '');
    if (beforeTail.endsWith(',')) out = beforeTail.slice(0, -1) + '\n' + out.slice(tailAt);
  }

  /* ---- adds: append a full project block before the closing bracket ---- */
  for (const p of adds || []) {
    const existing = readProjects(out).map(x => x.id);
    let id = clean(p.id || slugify(p.titleEn || p.titleAr));
    if (!id) throw new Error('project needs an id');
    if (existing.includes(id)) throw new Error(`id already used: ${id}`);
    const no = clean(p.no).padStart(2, '0');
    if (!/^\d{2}$/.test(no)) throw new Error('bad order number');
    if (!CATS.includes(clean(p.cat))) throw new Error('bad category');
    if (!clean(p.titleAr) || !clean(p.titleEn)) throw new Error('title cannot be empty');
    if (!p.cover || !p.cover.src) throw new Error('a cover image is required');
    const project = { ...p, id, no, cat: clean(p.cat), titleAr: clean(p.titleAr), titleEn: clean(p.titleEn) };
    const arrEnd = out.lastIndexOf(']');
    const head = out.slice(0, arrEnd).replace(/[\s,]+$/, '');
    out = head + ',\n\n' + projectComment(project) + '\n' + projectLiteral(project) + '\n' + out.slice(arrEnd);
    changes.push({ id, field: 'added', from: '', to: project.titleAr });
  }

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
    const adds = Array.isArray(body.adds) ? body.adds : [];
    const deletes = Array.isArray(body.deletes) ? body.deletes : [];
    const files = Array.isArray(body.files) ? body.files : [];

    if (!edits.length && !adds.length && !deletes.length && !files.length) return bad('nothing to change');
    if (edits.length + adds.length + deletes.length > 40) return bad('too many changes in one go');
    if (files.length > 14) return bad('too many images in one go');

    for (const e of edits) {
      for (const k of ['titleAr', 'titleEn', 'subtitleAr', 'subtitleEn']) {
        if (e[k] != null && clean(e[k]).length > MAX_TEXT) return bad(`text too long (${k})`);
      }
      if (e.titleAr != null && !clean(e.titleAr)) return bad('title cannot be empty');
      if (e.titleEn != null && !clean(e.titleEn)) return bad('title cannot be empty');
    }
    for (const a of adds) {
      for (const k of ['titleAr', 'titleEn', 'subtitleAr', 'subtitleEn']) {
        if (a[k] != null && clean(a[k]).length > MAX_TEXT) return bad(`text too long (${k})`);
      }
    }

    let totalBytes = 0;
    const newFiles = [];
    for (const f of files) {
      const path = String(f.path || '');
      if (!/^assets\/img\/[A-Za-z0-9._-]+\.(jpg|jpeg|png|webp)$/.test(path)) return bad(`bad image path: ${path}`);
      const b64 = String(f.content || '');
      if (!/^[A-Za-z0-9+/=]+$/.test(b64)) return bad('bad image data');
      const bytes = Math.floor(b64.length * 3 / 4);
      if (bytes > 3 * 1024 * 1024) return bad(`image too large: ${path}`);
      totalBytes += bytes;
      newFiles.push({ path, b64 });
    }
    if (totalBytes > 12 * 1024 * 1024) return bad('too much image data in one go');

    let attempt = 0;
    while (attempt < 2) {
      attempt++;
      let applied;
      try {
        const data = await readFile(env, DATA_PATH);
        if (!data) return bad('projects.js missing in repo', 500);
        applied = applyEdits(data.text, edits, adds, deletes);
      } catch (e) {
        return bad(String(e.message || e), 400);
      }
      if (!applied.changes.length) return ok({ ok: true, changed: 0, changes: [], text: applied.text });

      const parts = [];
      const nEdit = applied.changes.filter(c => !['added', 'deleted', 'cover', 'gallery'].includes(c.field)).length;
      if (nEdit) parts.push(`${nEdit} field${nEdit > 1 ? 's' : ''}`);
      if (applied.changes.some(c => c.field === 'cover')) parts.push('cover image');
      if (applied.changes.some(c => c.field === 'gallery')) parts.push('gallery');
      if (adds.length) parts.push(`+${adds.length} project${adds.length > 1 ? 's' : ''}`);
      if (deletes.length) parts.push(`-${deletes.length} project${deletes.length > 1 ? 's' : ''}`);
      const message = `content: ${parts.join(', ')}`;

      try {
        const commit = await commitFiles(env, [
          ...newFiles.map(f => ({ path: f.path, b64: f.b64 })),
          { path: DATA_PATH, text: applied.text }
        ], message);
        clearHits(ip);
        return ok({ ok: true, changed: applied.changes.length, changes: applied.changes, commit, text: applied.text });
      } catch (e) {
        if (attempt < 2) continue;
        return bad(String(e.message || e), 502);
      }
    }
    return bad('could not save, try again', 502);
  }

  return bad('unknown action');
}
