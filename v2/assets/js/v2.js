/* =========================================================================
   ARVO v2 — a corridor of projects.

   One scene per project, all generated from assets/js/projects.js.
   The movement is driven by the scroll position itself (scrubbed), not by
   timers: the scene you leave recedes and sinks, the next one comes up out
   of the depth. Everything is transform + opacity on two layers, so it stays
   cheap on a phone. prefers-reduced-motion turns it all off.
   ========================================================================= */
(function () {
  'use strict';

  var P = (window.PROJECTS || []).filter(function (p) { return p && p.status !== 'draft'; });
  var lang = 'ar';
  try { lang = localStorage.getItem('arvo-v2-lang') || 'ar'; } catch (e) {}
  var mqReduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var reduce = mqReduce.matches;
  var root = document.getElementById('work');
  var barFill = document.getElementById('barFill');
  var hudNo = document.getElementById('hudNo');
  var hero = document.getElementById('heroVideo');
  var intro = document.getElementById('intro');

  function T(ar, en) { return lang === 'ar' ? ar : en; }
  function img(src) { return '../' + src; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) {
    return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c];
  }); }

  /* ── scenes ───────────────────────────────────────────────────── */
  function render() {
    root.innerHTML = P.map(function (p, i) {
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
              ' alt="' + esc(alt) + '"' + fstyle +
              ' loading="' + (i < 3 ? 'eager' : 'lazy') + '"' +
              ' fetchpriority="' + (i === 0 ? 'high' : 'auto') + '" decoding="async">' +
          '</div>' +
          '<div class="veil"></div>' +
          '<div class="place-copy">' +
            '<div class="place-no" dir="ltr">' + esc(p.no) + ' <i>/</i> ' + String(P.length).padStart(2, '0') + '</div>' +
            '<h2 class="place-title"><span>' + esc(p.title[lang] || p.title.ar) + '</span></h2>' +
            '<p class="place-sub">' + esc((p.subtitle && (p.subtitle[lang] || p.subtitle.ar)) || '') + '</p>' +
            '<a class="place-open" href="../project.html?id=' + encodeURIComponent(p.id) + '">' +
              T('دخول المشروع', 'Enter the project') + '</a>' +
          '</div>' +
        '</section>';
    }).join('');
    collect();
  }

  /* ── the corridor: scrub the depth from the scroll position ────── */
  var scenes = [];
  var vh = window.innerHeight;

  function collect() {
    scenes = Array.prototype.map.call(document.querySelectorAll('.scene'), function (el) {
      return {
        el: el,
        media: el.querySelector('.scene-media'),
        veil: el.querySelector('.veil'),
        img: el.querySelector('.scene-media img, .scene-media video'),
        copy: el.querySelector('.place-copy'),
        title: el.querySelector('.place-title span'),
        top: 0, h: 0, visible: true
      };
    });
    measure();
  }

  function measure() {
    vh = window.innerHeight;
    var y = window.scrollY || document.documentElement.scrollTop;
    scenes.forEach(function (s) {
      var r = s.el.getBoundingClientRect();
      s.top = r.top + y;
      s.h = s.el.offsetHeight || vh;
    });
  }

  var px = 0, py = 0, tx = 0, ty = 0;

  function paint() {
    if (reduce) return;
    var y = window.scrollY || document.documentElement.scrollTop;
    px += (tx - px) * 0.08;
    py += (ty - py) * 0.08;

    for (var i = 0; i < scenes.length; i++) {
      var s = scenes[i];
      var t = (y - s.top) / (s.h || vh);          // 0 = scene pinned to the top
      if (t < -1.15 || t > 1.15) {
        if (s.visible) {
          s.visible = false;
          s.el.style.visibility = 'hidden';
        }
        continue;
      }
      if (!s.visible) { s.visible = true; s.el.style.visibility = 'visible'; }

      var inP = Math.min(1, Math.max(0, 1 + t));   // 0 far below → 1 in place
      var outP = Math.min(1, Math.max(0, t));      // 0 in place → 1 gone above

      // depth: the scene you leave shrinks and sinks, the next rises out of it
      var scale = t < 0 ? 0.86 + 0.14 * inP : 1 - 0.14 * outP;
      var shift = t < 0 ? (1 - inP) * 7 : outP * 5;       // % of its own height
      var fade = t < 0 ? 0.25 + 0.75 * inP : 1 - 0.6 * outP;
      var blur = t < 0 ? (1 - inP) * 7 : outP * 6;

      var mt = 'translate3d(0,' + shift.toFixed(3) + '%,0) scale(' + scale.toFixed(4) + ')';
      s.media.style.transform = mt;
      s.media.style.filter = blur > 0.15 ? 'blur(' + blur.toFixed(2) + 'px)' : 'none';
      s.media.style.opacity = fade.toFixed(3);
      if (s.veil) {
        s.veil.style.transform = mt;
        s.veil.style.opacity = (0.35 + 0.65 * (1 - Math.min(1, Math.abs(t)))).toFixed(3);
      }

      // the copy holds the front plane and drifts a little faster than the image
      if (s.copy) {
        s.copy.style.transform = 'translate3d(0,' + (-t * 26).toFixed(2) + 'px,0)';
        s.copy.style.opacity = (t < 0 ? 0.15 + 0.85 * inP : 1 - 0.9 * outP).toFixed(3);
      }
      // the name wipes up from under its own line
      if (s.title) {
        var reveal = Math.min(1, Math.max(0, (inP - 0.15) / 0.7));
        s.title.style.transform = 'translate3d(0,' + ((1 - reveal) * 105).toFixed(2) + '%,0)';
      }
      // pointer / gyro drift on the image itself
      if (s.img) {
        s.img.style.setProperty('--px', (px * 10).toFixed(2) + 'px');
        s.img.style.setProperty('--py', (py * 10).toFixed(2) + 'px');
      }
    }
  }

  var ticking = false;
  function onScroll() {
    var h = document.documentElement.scrollHeight - window.innerHeight;
    var y = window.scrollY || document.documentElement.scrollTop;
    if (barFill) barFill.style.width = (h > 0 ? (y / h) * 100 : 0) + '%';

    // the counter names the scene holding the middle of the screen
    var mid = y + window.innerHeight * 0.5;
    for (var i = 0; i < scenes.length; i++) {
      var s = scenes[i];
      if (s.el.id.indexOf('p-') !== 0) continue;
      if (mid >= s.top && mid < s.top + s.h) {
        if (hudNo && hudNo.textContent !== s.el.getAttribute('data-no')) hudNo.textContent = s.el.getAttribute('data-no');
        window.__lastPlace = s.el.id;
        break;
      }
    }
    paint();
  }

  window.addEventListener('scroll', function () {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () { onScroll(); ticking = false; });
  }, { passive: true });

  window.addEventListener('resize', function () { measure(); paint(); }, { passive: true });
  window.addEventListener('orientationchange', measure, { passive: true });

  /* ── pointer and gyro drift ───────────────────────────────────── */
  if (!reduce) {
    window.addEventListener('mousemove', function (e) {
      tx = (e.clientX / window.innerWidth - 0.5) * 2;
      ty = (e.clientY / window.innerHeight - 0.5) * 2;
    }, { passive: true });

    var gyro = function (e) {
      if (e.gamma == null) return;
      tx = Math.max(-1, Math.min(1, e.gamma / 25));
      ty = Math.max(-1, Math.min(1, ((e.beta || 0) - 45) / 40));
    };
    window.addEventListener('deviceorientation', gyro, { passive: true });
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
    onScroll();
  }

  document.querySelectorAll('.lang button').forEach(function (b) {
    b.addEventListener('click', function () {
      lang = b.getAttribute('data-lang');
      try { localStorage.setItem('arvo-v2-lang', lang); } catch (e) {}
      applyLang();
    });
  });

  /* ── opening: black, the mark draws itself, the film comes up ──── */
  function playHero() {
    if (!hero || reduce) return;
    hero.muted = true;
    var p = hero.play();
    if (p && p.catch) {
      p.catch(function () {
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

  function openCurtain() {
    if (!intro) { document.body.classList.add('is-lit'); return; }
    var done = false;
    var finish = function () {
      if (done) return;
      done = true;
      intro.classList.add('is-gone');
      document.body.classList.add('is-lit');
      setTimeout(function () { if (intro && intro.parentNode) intro.parentNode.removeChild(intro); }, 1400);
    };
    if (reduce) { finish(); return; }
    playHero();
    setTimeout(finish, 1650);
    ['click', 'touchstart', 'wheel', 'keydown'].forEach(function (ev) {
      window.addEventListener(ev, finish, { passive: true, once: true });
    });
  }

  applyLang();
  if (reduce) { document.body.classList.add('is-lit'); if (intro) intro.parentNode.removeChild(intro); }
  else { openCurtain(); }
  onScroll();
})();
