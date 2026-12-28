/* =========================================================================
   APP — shared behaviour for both versions.
   Renders the work grid + project page from projects.js, switches language,
   handles filters, reveal, lightbox and the WhatsApp brief form.
   Nothing here is brand-specific: the brand config lives in each version's
   brand.js (window.BRAND).
   ========================================================================= */
(function () {
  'use strict';

  var B = window.BRAND || {};
  var P = window.PROJECTS || [];
  var DICT = window.I18N || { ar: {}, en: {} };
  var LS = 'aa-lang';
  var lang = 'ar';

  try {
    var saved = localStorage.getItem(LS);
    if (saved === 'ar' || saved === 'en') lang = saved;
  } catch (e) {}

  /* ---------- helpers ---------- */
  function t(key) {
    if (B.overrides && B.overrides[key]) return B.overrides[key][lang];
    var d = DICT[lang] || {};
    if (d[key] !== undefined) return d[key];
    return (DICT.ar && DICT.ar[key]) || key;
  }
  function fill(str, map) {
    return String(str || '').replace(/\{(\w+)\}/g, function (m, k) {
      return map[k] !== undefined ? map[k] : m;
    });
  }
  function el(tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html !== undefined) n.innerHTML = html;
    return n;
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function pub() { return P.filter(function (p) { return p.status !== 'placeholder'; }); }

  /* ---------- language ---------- */
  function applyStatic() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

    document.querySelectorAll('[data-i18n]').forEach(function (n) {
      var v = t(n.getAttribute('data-i18n'));
      if (v) n.textContent = v;
    });
    document.querySelectorAll('[data-i18n-ph]').forEach(function (n) {
      n.setAttribute('placeholder', t(n.getAttribute('data-i18n-ph')));
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (n) {
      n.setAttribute('aria-label', t(n.getAttribute('data-i18n-aria')));
    });
    document.querySelectorAll('[data-i18n-alt]').forEach(function (n) {
      n.setAttribute('alt', t(n.getAttribute('data-i18n-alt')));
    });
    document.querySelectorAll('[data-lang-btn]').forEach(function (n) {
      n.setAttribute('aria-pressed', String(n.getAttribute('data-lang-btn') === lang));
    });
    var alt = document.querySelector('[data-lang-toggle]');
    if (alt) alt.setAttribute('aria-label', lang === 'ar' ? 'التبديل للإنجليزية' : 'Switch to Arabic');
  }

  /* ---------- work grid ---------- */
  function buildCard(p, i) {
    if (p.status === 'placeholder') {
      var slot = el('article', 'card card--empty rv');
      slot.setAttribute('data-cat', 'placeholder');
      slot.innerHTML =
        '<div class="card-media"><div class="slot">' +
        '<span class="plus" aria-hidden="true">+</span>' +
        '<div class="t">' + esc(t('slot.title')) + '</div>' +
        '<div class="s">' + esc(t('slot.note')) + ' ' + esc(p.no) + ' · ' + esc(t('card.soon')) + '</div>' +
        '</div></div>' +
        '<div class="card-meta"><h3 class="card-title">' + esc(p.title[lang]) + '</h3>' +
        '<span class="card-cat">' + esc(p.subtitle[lang]) + '</span></div>';
      return slot;
    }

    var a = el('article', 'card rv');
    a.setAttribute('data-cat', p.cat);
    var arrow = lang === 'ar' ? '←' : '→';
    a.innerHTML =
      '<a class="card-link" href="project.html?id=' + encodeURIComponent(p.id) + '">' +
        '<div class="card-media">' +
          '<img src="' + p.cover.src + '"' +
            (p.cover.srcset ? ' srcset="' + p.cover.srcset + '" sizes="' + (p.cover.sizes || '100vw') + '"' : '') +
            ' width="' + p.cover.width + '" height="' + p.cover.height + '"' +
            ' alt="' + esc(p.cover.alt[lang]) + '"' +
            ' loading="' + (i === 0 ? 'eager' : 'lazy') + '"' +
            (i === 0 ? ' fetchpriority="high"' : '') +
            ' decoding="async">' +
          '<span class="card-no">' + esc(p.no) + '</span>' +
        '</div>' +
        '<div class="card-meta">' +
          '<h3 class="card-title">' + esc(p.title[lang]) + '</h3>' +
          '<span class="card-cat">' + esc(p.subtitle[lang]) + '</span>' +
        '</div>' +
        '<div class="card-foot"><span>' + esc(t('card.view')) + '</span>' +
        '<span class="arrow" aria-hidden="true">' + arrow + '</span></div>' +
      '</a>';
    return a;
  }

  function renderWork() {
    var grid = document.getElementById('work-grid');
    if (!grid) return;
    grid.innerHTML = '';
    P.forEach(function (p, i) { grid.appendChild(buildCard(p, i)); });
    var active = document.querySelector('.filters button[aria-pressed="true"]');
    filterGrid(active ? active.getAttribute('data-filter') : 'all');
    observe(grid.querySelectorAll('.rv'));
  }

  function filterGrid(cat) {
    var cards = document.querySelectorAll('#work-grid .card');
    var n = 0;
    cards.forEach(function (c) {
      var show = cat === 'all' || c.getAttribute('data-cat') === cat;
      c.hidden = !show;
      if (show) { n++; c.style.transitionDelay = (n > 1 ? Math.min(n * 40, 160) : 0) + 'ms'; }
    });
  }

  function initFilters() {
    var bar = document.querySelector('.filters');
    if (!bar) return;
    bar.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-filter]');
      if (!b) return;
      bar.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', 'false'); });
      b.setAttribute('aria-pressed', 'true');
      filterGrid(b.getAttribute('data-filter'));
    });
  }

  /* ---------- header ---------- */
  function initHeader() {
    var hdr = document.querySelector('.hdr');
    var onScroll = function () {
      if (!hdr) return;
      hdr.classList.toggle('is-stuck', window.scrollY > 12);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    var burger = document.querySelector('.burger');
    var nav = document.querySelector('.nav');
    if (burger && nav) {
      burger.addEventListener('click', function () {
        var open = nav.classList.toggle('is-open');
        burger.classList.toggle('is-open', open);
        burger.setAttribute('aria-expanded', String(open));
      });
      nav.addEventListener('click', function (e) {
        if (e.target.tagName === 'A') {
          nav.classList.remove('is-open');
          burger.classList.remove('is-open');
          burger.setAttribute('aria-expanded', 'false');
        }
      });
    }
  }

  /* ---------- reveal ---------- */
  var io = null;
  function observe(nodes) {
    if (!('IntersectionObserver' in window)) {
      Array.prototype.forEach.call(nodes, function (n) { n.classList.add('is-in'); });
      return;
    }
    if (!io) {
      io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    }
    Array.prototype.forEach.call(nodes, function (n) { io.observe(n); });
  }

  /* ---------- lightbox ---------- */
  function initLightbox() {
    var lb = document.querySelector('.lb');
    if (!lb) return;
    var img = lb.querySelector('img');
    document.addEventListener('click', function (e) {
      var m = e.target.closest('.gallery .media');
      if (m) {
        var source = m.querySelector('img');
        img.src = source.getAttribute('src');
        img.alt = source.getAttribute('alt') || '';
        lb.classList.add('is-open');
        document.body.style.overflow = 'hidden';
        return;
      }
      if (e.target.closest('.lb-close') || e.target === lb) {
        lb.classList.remove('is-open');
        img.src = '';
        document.body.style.overflow = '';
      }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && lb.classList.contains('is-open')) {
        lb.classList.remove('is-open');
        img.src = '';
        document.body.style.overflow = '';
      }
    });
  }

  /* ---------- project page ---------- */
  function projectIndex(id) {
    for (var i = 0; i < P.length; i++) if (P[i].id === id) return i;
    return 0;
  }

  function renderProject() {
    var root = document.getElementById('pj-root');
    if (!root) return;
    var id = new URLSearchParams(location.search).get('id');
    var p = P[projectIndex(id)];
    var isSlot = !p || p.status === 'placeholder';
    var num = p ? p.no : '01';

    if (isSlot) {
      document.title = t('pj.empty.title') + ' — ' + (B.name ? B.name[lang] : '');
      root.innerHTML =
        '<section class="pj-top shell">' +
          '<nav class="pj-crumbs"><a href="index.html#work">' + esc(t('pj.back')) + '</a>' +
          '<span class="sep">/</span><span>' + esc(num) + '</span></nav>' +
          '<div class="pj-head"><div><span class="eyebrow">' + esc(t('work.kicker')) + ' · ' + esc(num) + '</span>' +
          '<h1 class="pj-title">' + esc(p ? p.title[lang] : t('pj.empty.title')) + '</h1></div></div>' +
        '</section>' +
        '<section class="shell"><div class="pj-empty">' +
          '<span class="eyebrow">' + esc(t('card.soon')) + '</span>' +
          '<div class="t">' + esc(t('pj.empty.title')) + '</div>' +
          '<p>' + esc(t('pj.empty.text')) + '</p>' +
        '</div></section>' +
        '<section class="shell" style="padding-block: clamp(32px,5vw,64px)">' +
          '<a class="link-u" href="index.html#work">' + esc(t('pj.back')) + '</a>' +
        '</section>';
      observe(root.querySelectorAll('.rv'));
      return;
    }

    var spec = p.spec || {};
    function specRow(label, value) {
      var v = value && typeof value === 'object' ? value[lang] : value;
      if (v == null || v === '') return '';
      return '<div class="row"><dt>' + esc(label) + '</dt><dd>' + esc(v) + '</dd></div>';
    }
    var specRows =
      specRow(t('pj.client'), spec.client) +
      specRow(t('pj.year'), spec.year) +
      specRow(t('pj.category'), spec.category ? spec.category[lang] : null) +
      specRow(t('pj.area'), spec.area) +
      specRow(t('pj.tools'), spec.tools) +
      specRow(t('pj.location'), spec.location);

    var gallery = (p.gallery || []).map(function (g) {
      return '<figure><div class="media"><img src="' + g.src + '" width="' + g.width + '" height="' + g.height +
        '" alt="' + esc(g.alt[lang]) + '" loading="lazy" decoding="async"></div>' +
        (g.caption ? '<figcaption>' + esc(g.caption[lang]) + '</figcaption>' : '') + '</figure>';
    }).join('');

    // next published project (wraps around, skips the current one and empty slots)
    var list = pub();
    var next = null;
    if (list.length > 1) {
      var cur = list.indexOf(p);
      next = list[(cur + 1) % list.length];
    }

    var paragraphs = (p.overview[lang] || []).map(function (txt) { return '<p>' + esc(txt) + '</p>'; }).join('');
    var waText = encodeURIComponent(fill(t('pj.cta.text'), {}) + ' — ' + p.title[lang] + ' ' + location.href);
    var wa = 'https://wa.me/' + (B.waNumber || '') + '?text=' + waText;

    document.title = p.title[lang] + ' — ' + (B.name ? B.name[lang] : '');
    var mdesc = document.querySelector('meta[name="description"]');
    if (mdesc) mdesc.setAttribute('content', p.title[lang] + ' — ' + p.subtitle[lang] + ' — ' + (B.name ? B.name[lang] : 'ARVO'));

    root.innerHTML =
      '<section class="pj-top shell">' +
        '<nav class="pj-crumbs"><a href="index.html#work">' + esc(t('pj.back')) + '</a>' +
          '<span class="sep">/</span><span>' + esc(num) + '</span>' +
          '<span class="sep">/</span><span>' + esc(p.subtitle[lang]) + '</span></nav>' +
        '<div class="pj-head">' +
          '<div>' +
            '<span class="eyebrow">' + esc(p.subtitle[lang]) + '</span>' +
            '<h1 class="pj-title">' + esc(p.title[lang]) + '</h1>' +
          '</div>' +
        '</div>' +
      '</section>' +
      '<section class="shell">' +
        '<figure class="pj-cover">' +
          '<img src="' + p.cover.src + '"' + (p.cover.srcset ? ' srcset="' + p.cover.srcset + '" sizes="(max-width: 1340px) 92vw, 1200px"' : '') +
            ' width="' + p.cover.width + '" height="' + p.cover.height + '" alt="' + esc(p.cover.alt[lang]) + '"' +
            ' fetchpriority="high" decoding="async">' +
          '<figcaption class="cap"><span>' + esc(p.title[lang]) + ' — ' + esc(p.subtitle[lang]) + '</span>' +
          '<span>' + esc(num) + ' / ' + String(pub().length).padStart(2, '0') + '</span></figcaption>' +
        '</figure>' +
      '</section>' +
      '<section class="pj-body shell">' +
        '<div class="pj-overview"><h2>' + esc(t('pj.overview')) + '</h2>' + paragraphs + '</div>' +
        '<aside class="spec"><h3>' + esc(t('pj.spec')) + '</h3><dl>' + specRows + '</dl>' +
          '<p class="note">' + esc(t('pj.note')) + '</p></aside>' +
      '</section>' +
      (gallery ? '<section class="shell"><div class="pj-gal"><h2>' + esc(t('pj.gallery')) + '</h2>' +
        '<div class="gallery" data-count="' + (p.gallery || []).length + '">' + gallery + '</div></div></section>' : '') +
      (next ? '<section class="shell"><div class="pj-next"><a href="project.html?id=' + encodeURIComponent(next.id) + '">' +
        '<span class="lab">' + esc(t('pj.next')) + '</span><span class="t">' + esc(next.title[lang]) + '</span></a>' +
        '<a class="btn" href="index.html#work">' + esc(t('pj.back')) + '</a></div></section>' : '') +
      '<section class="shell"><div class="pj-cta">' +
        '<div><h2>' + esc(t('pj.cta.title')) + '</h2><p>' + esc(t('pj.cta.text')) + '</p></div>' +
        '<a class="btn btn--solid" href="' + wa + '" target="_blank" rel="noopener">' + esc(t('pj.cta.btn')) + '</a>' +
      '</div></section>' +
      '<div style="height: clamp(48px,7vw,96px)"></div>';

    observe(root.querySelectorAll('.rv'));
  }

  /* ---------- brief form ---------- */
  function initForm() {
    var form = document.getElementById('brief');
    if (!form) return;
    var status = form.querySelector('.form-status');

    function invalid(field, on) {
      var wrap = field.closest('.field');
      if (wrap) wrap.classList.toggle('is-invalid', on);
    }

    function compose() {
      var name = form.elements.name.value.trim();
      var typeSel = form.elements.type;
      var typeTxt = typeSel.value ? t('opt.type.' + typeSel.value) : '';
      var area = form.elements.area.value.trim();
      var budgetSel = form.elements.budget;
      var budgetTxt = budgetSel.value ? t('opt.budget.' + budgetSel.value) : '';
      var msg = form.elements.message.value.trim();

      var lines = [fill(t('form.wa'), { name: name })];
      if (typeTxt) lines.push(fill(t('form.wa.type'), { v: typeTxt }));
      if (area) lines.push(fill(t('form.wa.area'), { v: area }));
      if (budgetTxt) lines.push(fill(t('form.wa.budget'), { v: budgetTxt }));
      if (msg) lines.push(fill(t('form.wa.msg'), { v: msg }));
      return lines.join('\n');
    }

    function validate() {
      var ok = true;
      [['name', 'form.err.name'], ['type', 'form.err.type'], ['message', 'form.err.msg']].forEach(function (pair) {
        var f = form.elements[pair[0]];
        var bad = !f.value.trim();
        invalid(f, bad);
        var errNode = f.closest('.field').querySelector('.err');
        if (errNode) errNode.textContent = t(pair[1]);
        if (bad) ok = false;
      });
      return ok;
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      status.textContent = '';
      if (!validate()) {
        var first = form.querySelector('.is-invalid input, .is-invalid select, .is-invalid textarea');
        if (first) first.focus();
        return;
      }
      var url = 'https://wa.me/' + (B.waNumber || '') + '?text=' + encodeURIComponent(compose());
      var win = window.open(url, '_blank', 'noopener');
      status.textContent = win ? t('form.ok') : t('form.fail');
    });

    var copyBtn = form.querySelector('[data-copy]');
    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        var text = compose();
        var done = function () { status.textContent = t('form.ok.copy'); };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(done, function () { status.textContent = t('form.fail'); });
        } else {
          var ta = document.createElement('textarea');
          ta.value = text; document.body.appendChild(ta); ta.select();
          try { document.execCommand('copy'); done(); } catch (err) { status.textContent = t('form.fail'); }
          document.body.removeChild(ta);
        }
      });
    }
  }

  /* ---------- year ---------- */
  function stampYear() {
    document.querySelectorAll('[data-year]').forEach(function (n) {
      n.textContent = new Date().getFullYear();
    });
  }

  /* ---------- boot ---------- */
  function setLang(next, persist) {
    lang = next;
    if (persist) { try { localStorage.setItem(LS, lang); } catch (e) {} }
    applyStatic();
    renderWork();
    renderProject();
    if (persist) window.scrollTo({ top: window.scrollY, behavior: 'auto' });
  }

  function boot() {
    applyStatic();
    initHeader();
    renderWork();
    renderProject();
    initFilters();
    initLightbox();
    initForm();
    stampYear();
    document.querySelectorAll('[data-lang-btn]').forEach(function (b) {
      b.addEventListener('click', function () { setLang(b.getAttribute('data-lang-btn'), true); });
    });
    observe(document.querySelectorAll('.rv'));
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
