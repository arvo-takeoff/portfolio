/* =========================================================================
   ARVO v3 — scenes from the one data file, motion scrubbed by the scroll.
   ========================================================================= */
(function () {
  'use strict';

  var P = (window.PROJECTS || []).filter(function (p) { return p && p.status !== 'draft'; });
  var lang = 'ar';
  try { lang = localStorage.getItem('arvo-v3-lang') || 'ar'; } catch (e) {}
  var mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  var reduce = mq.matches;
  var root = document.getElementById('work');
  var bar = document.getElementById('barFill');
  var hudNo = document.getElementById('hudNo');
  var hudTotal = document.getElementById('hudTotal');
  var hero = document.getElementById('heroVideo');
  var intro = document.getElementById('intro');

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) {
    return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; }); }

  var EST = [
    ['محارة', 'Plastering', '63,709'], ['جبس', 'Gypsum ceilings', '58,168'],
    ['سيراميك وبورسلين', 'Porcelain and ceramic', '179,193'], ['كهرباء', 'Electrical', '160,308'],
    ['سباكة', 'Plumbing', '72,500'], ['تكييف', 'Air conditioning', '10,200'],
    ['دهانات', 'Paint', '61,100'], ['أبواب وشبابيك', 'Doors and windows', '81,808'],
    ['تشغيل وموقع', 'Site running cost', '26,000']
  ];
  var CHECK = [
    ['المباني والتعديلات', 'قد المباني (أول مدماك) على منسوب واحد، ورفرفة العتب محسوبة على الجانبين.', 'Masonry and alterations', 'The first course sits on one level, and the lintel bearing is checked on both sides.'],
    ['السباكة', 'صناديق الدفن للقاعد المعلّق قبل الردم، والشرب ١ متر فوق منسوب التشطيب.', 'Plumbing', 'Buried boxes for wall-hung sanitary ware go in before backfilling; water level is 1 m above the finished floor.'],
    ['الكهرباء', 'عدد النقاط على عدد الغرف الحقيقي (الغرف + المطبخ)، وكل نقطة على منسوب واحد.', 'Electrical', 'Point count follows the real room count (rooms plus kitchen), and every point sits on the same level.'],
    ['المحارة', 'طرطشة ثم محارة ناعمة، ومعايرة الخامات على المرجع المعتمد.', 'Plastering', 'Spatter coat then smooth plaster, with materials measured against the approved reference.'],
    ['الأسقف الجبس', 'فلات كامل أو متوسط حسب الاتفاق، والإضاءة المخفية قبل التسليم.', 'Gypsum ceilings', 'Full flat or partial as agreed, with the concealed lighting finished before handover.'],
    ['السيراميك والبورسلين', 'أوتار الأرضيات قبل التركيب، والطية موحدة في كل المساحة.', 'Porcelain and ceramic', 'Floor screed guides go down before fixing, and the fall is consistent across the area.'],
    ['الأبواب والشبابيك', 'الإشراب للعتب من منسوب التشطيب، والشبابيك بمساحاتها المحددة لكل فراغ.', 'Doors and windows', 'Lintel water level is taken from the finished floor, and windows keep the area set for each space.'],
    ['الدهانات', 'بعد استلام المحارة، وبعد خصم مساحات الشبابيك.', 'Paint', 'Only after the plaster is received, with window areas deducted.']
  ];

  function renderPaper() {
    var t = document.getElementById('estRows');
    if (t) {
      var rows = EST.map(function (r) {
        return '<tr><td><span data-ar="' + esc(r[0]) + '" data-en="' + esc(r[1]) + '">' + esc(lang === 'ar' ? r[0] : r[1]) + '</span></td><td>' + r[2] + '</td></tr>';
      }).join('');
      rows += '<tr class="sum"><td><span data-ar="مجموع البنود" data-en="Items subtotal">' + (lang === 'ar' ? 'مجموع البنود' : 'Items subtotal') + '</span></td><td>712,985</td></tr>' +
        '<tr><td class="muted"><span data-ar="احتياطي فروق أسعار ٥٪" data-en="Price-variation reserve, 5%">' + (lang === 'ar' ? 'احتياطي فروق أسعار ٥٪' : 'Price-variation reserve, 5%') + '</span></td><td class="muted">35,650</td></tr>' +
        '<tr class="sum"><td><span data-ar="الإجمالي" data-en="Total">' + (lang === 'ar' ? 'الإجمالي' : 'Total') + '</span></td><td>748,635</td></tr>' +
        '<tr><td class="muted"><span data-ar="نسبة الإشراف ١٥٪" data-en="Supervision, 15%">' + (lang === 'ar' ? 'نسبة الإشراف ١٥٪' : 'Supervision, 15%') + '</span></td><td class="muted">106,948</td></tr>' +
        '<tr class="grand"><td><span data-ar="الإجمالي بعد الإشراف" data-en="Total including supervision">' + (lang === 'ar' ? 'الإجمالي بعد الإشراف' : 'Total including supervision') + '</span></td><td>855,583</td></tr>';
      t.innerHTML = rows;
    }
    var c = document.getElementById('checkList');
    if (c) {
      c.innerHTML = CHECK.map(function (r) {
        return '<li><b><span data-ar="' + esc(r[0]) + '" data-en="' + esc(r[2]) + '">' + esc(lang === 'ar' ? r[0] : r[2]) + '</span></b>' +
          '<span><span data-ar="' + esc(r[1]) + '" data-en="' + esc(r[3]) + '">' + esc(lang === 'ar' ? r[1] : r[3]) + '</span></span></li>';
      }).join('');
    }
  }

  function renderScenes() {
    root.innerHTML = P.map(function (p, i) {
      var c = p.cover || {};
      var src = c.src ? '../' + c.src : '';
      var srcset = c.srcset ? c.srcset.split(',').map(function (s) {
        var b = s.trim().split(' '); return '../' + b[0] + (b[1] ? ' ' + b[1] : '');
      }).join(', ') : '';
      var alt = (c.alt && (c.alt[lang] || c.alt.ar)) || (p.title[lang] || p.title.ar);
      var f = p.focus || {};
      var fpos = (f.x || '50%') + ' ' + (f.y || '50%');
      var style = ' style="object-position:' + fpos + ';--o:' + fpos + ';--z:' + (f.zoom || 1) + '"';
      return '<section class="scene place" id="p-' + esc(p.id) + '" data-no="' + esc(p.no) + '">' +
        '<div class="scene-media"><img src="' + esc(src) + '"' + (srcset ? ' srcset="' + esc(srcset) + '"' : '') +
          ' sizes="100vw" width="' + (c.width || 1600) + '" height="' + (c.height || 1000) + '" alt="' + esc(alt) + '"' + style +
          ' loading="' + (i < 3 ? 'eager' : 'lazy') + '" fetchpriority="' + (i === 0 ? 'high' : 'auto') + '" decoding="async"></div>' +
        '<div class="veil"></div>' +
        '<div class="place-copy">' +
          '<div class="place-no" dir="ltr">' + esc(p.no) + ' <i>/</i> ' + String(P.length).padStart(2, '0') + '</div>' +
          '<h2 class="place-title"><span>' + esc(p.title[lang] || p.title.ar) + '</span></h2>' +
          '<p class="place-sub">' + esc((p.subtitle && (p.subtitle[lang] || p.subtitle.ar)) || '') + '</p>' +
          '<a class="place-open" href="../project.html?id=' + encodeURIComponent(p.id) + '">' +
            (lang === 'ar' ? 'دخول المشروع' : 'Enter the project') + '</a>' +
        '</div></section>';
    }).join('');
    collect();
  }

  /* ── scrubbed depth ──────────────────────────────────────────── */
  var scenes = [], vh = window.innerHeight, px = 0, py = 0, tx = 0, ty = 0;

  function collect() {
    scenes = Array.prototype.map.call(document.querySelectorAll('.scene'), function (el) {
      return { el: el, media: el.querySelector('.scene-media'), veil: el.querySelector('.veil'),
        img: el.querySelector('.scene-media img, .scene-media video'),
        copy: el.querySelector('.place-copy'), title: el.querySelector('.place-title span'),
        top: 0, h: 0, on: true };
    });
    measure();
  }
  function measure() {
    vh = window.innerHeight;
    var y = window.scrollY || document.documentElement.scrollTop;
    scenes.forEach(function (s) { var r = s.el.getBoundingClientRect(); s.top = r.top + y; s.h = s.el.offsetHeight || vh; });
  }
  function paint() {
    var y = window.scrollY || document.documentElement.scrollTop;
    px += (tx - px) * .07; py += (ty - py) * .07;
    for (var i = 0; i < scenes.length; i++) {
      var s = scenes[i];
      var t = (y - s.top) / (s.h || vh);
      if (t < -1.1 || t > 1.1) { if (s.on) { s.on = false; s.el.style.visibility = 'hidden'; } continue; }
      if (!s.on) { s.on = true; s.el.style.visibility = 'visible'; }
      if (reduce) continue;
      var inP = Math.min(1, Math.max(0, 1 + t));
      var outP = Math.min(1, Math.max(0, t));
      var scale = t < 0 ? .86 + .14 * inP : 1 - .14 * outP;
      var shift = t < 0 ? (1 - inP) * 7 : outP * 5;
      var fade = t < 0 ? .25 + .75 * inP : 1 - .6 * outP;
      var blur = t < 0 ? (1 - inP) * 7 : outP * 6;
      var m = 'translate3d(0,' + shift.toFixed(3) + '%,0) scale(' + scale.toFixed(4) + ')';
      s.media.style.transform = m;
      s.media.style.filter = blur > .15 ? 'blur(' + blur.toFixed(2) + 'px)' : 'none';
      s.media.style.opacity = fade.toFixed(3);
      if (s.veil) s.veil.style.opacity = (.4 + .6 * (1 - Math.min(1, Math.abs(t)))).toFixed(3);
      if (s.copy) {
        s.copy.style.transform = 'translate3d(0,' + (-t * 26).toFixed(2) + 'px,0)';
        s.copy.style.opacity = (t < 0 ? .12 + .88 * inP : 1 - .9 * outP).toFixed(3);
      }
      if (s.title) {
        var rv = Math.min(1, Math.max(0, (inP - .15) / .7));
        s.title.style.transform = 'translate3d(0,' + ((1 - rv) * 105).toFixed(2) + '%,0)';
      }
      if (s.img) { s.img.style.setProperty('--px', (px * 9).toFixed(2) + 'px'); s.img.style.setProperty('--py', (py * 9).toFixed(2) + 'px'); }
    }
  }

  var tick = false;
  function onScroll() {
    var h = document.documentElement.scrollHeight - window.innerHeight;
    var y = window.scrollY || document.documentElement.scrollTop;
    if (bar) bar.style.width = (h > 0 ? (y / h) * 100 : 0) + '%';
    var mid = y + window.innerHeight * .5;
    for (var i = 0; i < scenes.length; i++) {
      var s = scenes[i];
      if (s.el.id.indexOf('p-') !== 0) continue;
      if (mid >= s.top && mid < s.top + s.h) {
        if (hudNo && hudNo.textContent !== s.el.getAttribute('data-no')) hudNo.textContent = s.el.getAttribute('data-no');
        break;
      }
    }
    paint();
  }
  window.addEventListener('scroll', function () {
    if (tick) return; tick = true;
    requestAnimationFrame(function () { onScroll(); tick = false; });
  }, { passive: true });
  window.addEventListener('resize', function () { measure(); paint(); }, { passive: true });

  if (!reduce) {
    window.addEventListener('mousemove', function (e) {
      tx = (e.clientX / window.innerWidth - .5) * 2;
      ty = (e.clientY / window.innerHeight - .5) * 2;
    }, { passive: true });
    window.addEventListener('deviceorientation', function (e) {
      if (e.gamma == null) return;
      tx = Math.max(-1, Math.min(1, e.gamma / 25));
      ty = Math.max(-1, Math.min(1, ((e.beta || 0) - 45) / 40));
    }, { passive: true });
  }

  /* ── language ────────────────────────────────────────────────── */
  function applyLang() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-ar]').forEach(function (n) {
      n.textContent = n.getAttribute(lang === 'ar' ? 'data-ar' : 'data-en');
    });
    document.querySelectorAll('.lang button').forEach(function (b) {
      b.classList.toggle('is-on', b.getAttribute('data-lang') === lang);
    });
    renderPaper();
    renderScenes();
    onScroll();
  }
  document.querySelectorAll('.lang button').forEach(function (b) {
    b.addEventListener('click', function () {
      lang = b.getAttribute('data-lang');
      try { localStorage.setItem('arvo-v3-lang', lang); } catch (e) {}
      applyLang();
    });
  });

  /* ── opening: black → the mark draws → the film comes up ─────── */
  function startFilm() {
    if (!hero || reduce) return;
    hero.muted = true;
    var p = hero.play();
    if (p && p.catch) p.catch(function () {
      var once = function () { hero.play().catch(function () {}); window.removeEventListener('touchstart', once); window.removeEventListener('click', once); };
      window.addEventListener('touchstart', once, { passive: true });
      window.addEventListener('click', once);
    });
  }

  function begin() {
    document.body.classList.add('is-loaded');
    if (reduce || !intro) { document.body.classList.add('is-lit'); if (intro && intro.parentNode) intro.parentNode.removeChild(intro); startFilm(); return; }
    var done = false;
    var finish = function () {
      if (done) return; done = true;
      intro.classList.add('is-gone');
      document.body.classList.add('is-lit');
      setTimeout(function () { if (intro && intro.parentNode) intro.parentNode.removeChild(intro); }, 1400);
    };
    startFilm();
    setTimeout(finish, 2100);
    ['click', 'touchstart', 'wheel', 'keydown'].forEach(function (ev) {
      window.addEventListener(ev, finish, { passive: true, once: true });
    });
  }

  applyLang();
  if (hudTotal) hudTotal.textContent = String(P.length).padStart(2, '0');
  // loading: out as soon as the first photograph is decoded, or 1.2 s at worst
  var first = root.querySelector('.scene-media img');
  var ready = function () { setTimeout(begin, 260); };
  if (first && first.decode) { first.decode().then(ready).catch(ready); } else { setTimeout(begin, 700); }
  setTimeout(begin, 1200);
  onScroll();
})();
