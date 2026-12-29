/* =========================================================================
   ARVO v2 — one scene per project.
   Everything is generated from assets/js/projects.js (the same file the main
   site uses), so adding a project there adds a scene here.
   ========================================================================= */
(function () {
  'use strict';

  var P = (window.PROJECTS || []).filter(function (p) { return p && p.status !== 'draft'; });
  var lang = 'ar';
  try { lang = localStorage.getItem('arvo-v2-lang') || 'ar'; } catch (e) {}
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var root = document.getElementById('work');
  var barFill = document.getElementById('barFill');
  var hero = document.getElementById('heroVideo');

  function T(ar, en) { return lang === 'ar' ? ar : en; }
  function img(src) { return '../' + src; }              // project data is root-relative
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) {
    return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c];
  }); }

  /* ── scenes ───────────────────────────────────────────────────── */
  function render() {
    root.innerHTML = P.map(function (p) {
      var c = p.cover || {};
      var src = c.src ? img(c.src) : '';
      var srcset = c.srcset ? c.srcset.split(',').map(function (s) {
        var bits = s.trim().split(' ');
        return img(bits[0]) + (bits[1] ? ' ' + bits[1] : '');
      }).join(', ') : '';
      var alt = (c.alt && (c.alt[lang] || c.alt.ar)) || (p.title[lang] || p.title.ar);
      var f = p.focus || {};
      var fpos = (f.x || '50%') + ' ' + (f.y || '50%');
      var fstyle = (f.x || f.y || f.zoom)
        ? ' style="object-position:' + fpos + ';--o:' + fpos + ';--z:' + (f.zoom || 1) + '"'
        : '';
      return '' +
        '<section class="scene place" id="p-' + esc(p.id) + '" data-no="' + esc(p.no) + '">' +
          '<div class="scene-media">' +
            '<img src="' + esc(src) + '"' + (srcset ? ' srcset="' + esc(srcset) + '"' : '') +
              ' sizes="100vw" width="' + (c.width || 1600) + '" height="' + (c.height || 1000) + '"' +
              ' alt="' + esc(alt) + '"' + fstyle + ' loading="' + (P.indexOf(p) < 3 ? 'eager' : 'lazy') + '"' +
              ' fetchpriority="' + (P.indexOf(p) === 0 ? 'high' : 'auto') + '" decoding="async">' +
          '</div>' +
          '<div class="veil"></div>' +
          '<div class="place-copy">' +
            '<div class="place-no" dir="ltr">' + esc(p.no) + ' / ' + String(P.length).padStart(2, '0') + '</div>' +
            '<h2 class="place-title">' + esc(p.title[lang] || p.title.ar) + '</h2>' +
            '<p class="place-sub">' + esc((p.subtitle && (p.subtitle[lang] || p.subtitle.ar)) || '') + '</p>' +
            '<a class="place-open" href="../project.html?id=' + encodeURIComponent(p.id) + '">' +
              T('دخول المشروع', 'Enter the project') + '</a>' +
          '</div>' +
        '</section>';
    }).join('');

    observe();
  }

  /* ── the movement: a scene settles as it arrives, eases back as it leaves ── */
  var io = null;
  function observe() {
    if (io) io.disconnect();
    if (!('IntersectionObserver' in window)) {
      root.querySelectorAll('.place').forEach(function (s) { s.classList.add('is-in'); });
      return;
    }
    io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting && e.intersectionRatio > 0.45) {
          e.target.classList.add('is-in');
          e.target.classList.remove('is-out');
        } else if (e.boundingClientRect.top < 0) {
          e.target.classList.add('is-out');
        } else {
          e.target.classList.remove('is-in', 'is-out');
        }
      });
    }, { threshold: [0, 0.45, 0.9] });
    root.querySelectorAll('.place').forEach(function (s) { io.observe(s); });
  }

  /* ── language ─────────────────────────────────────────────────── */
  function applyLang() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-ar]').forEach(function (n) {
      n.textContent = n.getAttribute(lang === 'ar' ? 'data-ar' : 'data-en');
    });
    document.querySelectorAll('.lang button').forEach(function (b) {
      b.classList.toggle('is-on', b.getAttribute('data-lang') === lang);
    });
    render();
    if (window.__lastPlace) {
      var s = document.getElementById(window.__lastPlace);
      if (s) { s.classList.add('is-in'); }
    }
  }

  document.querySelectorAll('.lang button').forEach(function (b) {
    b.addEventListener('click', function () {
      lang = b.getAttribute('data-lang');
      try { localStorage.setItem('arvo-v2-lang', lang); } catch (e) {}
      applyLang();
    });
  });

  /* ── hero clip: muted, looping, never blocks the page ──────────── */
  function playHero() {
    if (!hero || reduce) return;
    hero.muted = true;
    var p = hero.play();
    if (p && p.catch) {
      p.catch(function () {
        // autoplay refused: keep the poster, try once on the first touch
        var once = function () {
          hero.play().catch(function () {});
          window.removeEventListener('touchstart', once);
          window.removeEventListener('click', once);
        };
        window.addEventListener('touchstart', once, { passive: true });
        window.addEventListener('click', once);
      });
    }
  }

  /* ── progress ─────────────────────────────────────────────────── */
  function onScroll() {
    var h = document.documentElement.scrollHeight - window.innerHeight;
    var y = window.scrollY || document.documentElement.scrollTop;
    if (barFill) barFill.style.width = (h > 0 ? (y / h) * 100 : 0) + '%';
    var places = root.querySelectorAll('.place');
    for (var i = 0; i < places.length; i++) {
      var r = places[i].getBoundingClientRect();
      if (r.top <= window.innerHeight * 0.5 && r.bottom >= window.innerHeight * 0.5) {
        window.__lastPlace = places[i].id;
        break;
      }
    }
  }

  var ticking = false;
  window.addEventListener('scroll', function () {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () { onScroll(); ticking = false; });
  }, { passive: true });

  applyLang();
  playHero();
  onScroll();
})();
