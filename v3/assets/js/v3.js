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

  /* a wide render whose upper half is bare wall: v3 opens it on a crop that
     starts at the sofa, without touching the photograph the other pages use */
  var CROP = {
    'living-room': { src: 'assets/img/p02-focus-1600.jpg', srcset: 'assets/img/p02-focus-900.jpg 900w, assets/img/p02-focus-1600.jpg 1600w', width: 960, height: 623 }
  };

  function renderScenes() {
    root.innerHTML = '<div class="stage" id="stage"><div class="stage-fix">' + P.map(function (p, i) {
      var c = p.cover || {};
      if (CROP[p.id]) c = { src: CROP[p.id].src, srcset: CROP[p.id].srcset, sizes: '100vw', width: CROP[p.id].width, height: CROP[p.id].height, alt: c.alt };
      var src = c.src ? '../' + c.src : '';
      var srcset = c.srcset ? c.srcset.split(',').map(function (s) {
        var b = s.trim().split(' '); return '../' + b[0] + (b[1] ? ' ' + b[1] : '');
      }).join(', ') : '';
      var alt = (c.alt && (c.alt[lang] || c.alt.ar)) || (p.title[lang] || p.title.ar);
      var f = p.focus || {};
      var fpos = (f.x || '50%') + ' ' + (f.y || '50%');
      var style = ' style="object-position:' + fpos + ';--o:' + fpos + ';--z:' + (f.zoom || 1) + '"';
      var stand = srcset ? '../' + srcset.split(' ')[0] : src;
      return '<section class="scene place" id="p-' + esc(p.id) + '" data-no="' + esc(p.no) + '">' +
        '<div class="scene-media" style="background-image:url(' + esc(stand) + ');background-position:' + fpos + '"><img src="' + esc(src) + '"' + (srcset ? ' srcset="' + esc(srcset) + '"' : '') +
          ' sizes="' + ((f.zoom && f.zoom > 1.3) ? '1600px' : '100vw') + '" width="' + (c.width || 1600) + '" height="' + (c.height || 1000) + '" alt="' + esc(alt) + '"' + style +
          ' data-fy="' + (f.y ? parseFloat(f.y) / 100 : .5) + '" data-fz="' + (f.zoom || 1) + '" loading="eager" fetchpriority="' + (i === 0 ? 'high' : 'auto') + '" decoding="async"></div>' +
        '<div class="veil"></div>' +
        '<div class="place-copy">' +
          '<div class="place-no" dir="ltr">' + esc(p.no) + ' <i>/</i> ' + String(P.length).padStart(2, '0') + '</div>' +
          '<h2 class="place-title"><span>' + esc(p.title[lang] || p.title.ar) + '</span></h2>' +
          '<p class="place-sub">' + esc((p.subtitle && (p.subtitle[lang] || p.subtitle.ar)) || '') + '</p>' +
          '<a class="place-open" href="../project.html?id=' + encodeURIComponent(p.id) + '">' +
            (lang === 'ar' ? 'دخول المشروع' : 'Enter the project') + '</a>' +
        '</div></section>';
    }).join('') + '<i class="wipe-line" aria-hidden="true"></i></div></div>';
    collect();
  }

  /* ── scrubbed depth ──────────────────────────────────────────── */
  var scenes = [], vh = window.innerHeight, px = 0, py = 0, tx = 0, ty = 0;

  var stage = null, stageTop = 0, slot = 1000, wline = null;

  function collect() {
    stage = document.getElementById('stage');
    wline = document.querySelector('.wipe-line');
    scenes = Array.prototype.map.call(document.querySelectorAll('.stage .scene'), function (el, i) {
      return { el: el, i: i, media: el.querySelector('.scene-media'), veil: el.querySelector('.veil'),
        img: el.querySelector('.scene-media img, .scene-media video'),
        fy: (function (n) { return n ? parseFloat(n.getAttribute('data-fy')) || .5 : .5; })(el.querySelector('.scene-media img')),
        fz: (function (n) { return n ? parseFloat(n.getAttribute('data-fz')) || 1 : 1; })(el.querySelector('.scene-media img')),
        copy: el.querySelector('.place-copy'), title: el.querySelector('.place-title span'),
        on: true, clip: -1 };
    });
    measure();
  }
  /* every project owns one slot of scroll inside a pinned stage, so the screen
     is always one full photograph — a panel never arrives half-empty */
  function measure() {
    vh = window.innerHeight;
    slot = vh * 1.25;
    if (!stage) return;
    stage.style.height = (scenes.length * slot) + 'px';
    stageTop = stage.getBoundingClientRect().top + (window.scrollY || document.documentElement.scrollTop);
  }
  function paint() {
    var y = window.scrollY || document.documentElement.scrollTop;
    px += (tx - px) * .07; py += (ty - py) * .07;
    var cur = Math.max(0, Math.min(scenes.length - 1, Math.round((y - stageTop) / slot)));
    for (var i = 0; i < scenes.length; i++) {
      var s = scenes[i];
      var t = (y - stageTop) / slot - s.i;
      if (t < -1.3 || t > .9) {
        if (s.on) { s.on = false; s.el.style.visibility = 'hidden'; }
        continue;
      }
      if (!s.on) { s.on = true; s.el.style.visibility = 'visible'; }
      if (reduce) continue;

      /* the arriving photograph rises behind a clean edge: the screen keeps a
         full image at every scroll position, never a flat empty band */
      var e = Math.min(1, Math.max(0, (t + .5) / .5));
      var q = e * e * (3 - 2 * e);
      var clip = t < 0 ? (1 - q) * 100 : 0;
      if (Math.abs(clip - s.clip) > .02) {
        s.clip = clip;
        s.el.style.clipPath = clip > .02 ? 'inset(' + clip.toFixed(2) + '% 0 0 0)' : 'none';
      }
      if (wline && t < 0 && t > -.5) {
        wline.style.top = ((1 - q) * vh).toFixed(1) + 'px';
        wline.style.opacity = (Math.sin(Math.PI * q) * .9).toFixed(3);
      } else if (wline && t >= 0 && t < .02) { wline.style.opacity = '0'; }
      var scale = 1.24 - .24 * q;
      var shift = -(1 - q) * 10;
      s.media.style.transform = 'translate3d(0,' + shift.toFixed(2) + '%,0) scale(' + scale.toFixed(4) + ')';
      s.media.style.filter = q > .985 ? 'none' : 'blur(' + ((1 - q) * 2.6).toFixed(2) + 'px)';
      s.media.style.opacity = '1';

      if (s.veil) s.veil.style.opacity = (.35 + .65 * q).toFixed(3);
      /* one card speaks at a time: the arriving card's words wait until its
         frame has fully settled, and the leaving card keeps its words until the
         incoming frame covers them */
      if (s.copy) {
        var co = t <= 0 ? Math.min(1, Math.max(0, (e - .93) / .07)) : 1;
        s.copy.style.transform = 'translate3d(0,' + ((1 - co) * 20).toFixed(2) + 'px,0)';
        s.copy.style.opacity = co.toFixed(3);
      }
      if (s.title) {
        var rv = Math.min(1, Math.max(0, (e - .9) / .1));
        s.title.style.transform = 'translate3d(0,' + ((1 - rv) * 105).toFixed(2) + '%,0)';
      }
      if (s.img) {
        var base = -(s.fy - .5) * (s.fz - 1) * vh / 2;
        s.img.style.setProperty('--px', (px * 9).toFixed(2) + 'px');
        s.img.style.setProperty('--py', (py * 9 + base).toFixed(2) + 'px');
      }
    }
    if (hudNo) {
      var el = scenes[cur] && scenes[cur].el.getAttribute('data-no');
      if (el && hudNo.textContent !== el) hudNo.textContent = el;
    }
  }

  var tick = false;
  function onScroll() {
    var h = document.documentElement.scrollHeight - window.innerHeight;
    var y = window.scrollY || document.documentElement.scrollTop;
    if (bar) bar.style.width = (h > 0 ? (y / h) * 100 : 0) + '%';
    document.documentElement.classList.toggle('at-hero', y < window.innerHeight * .55);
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
  onScroll();

  /* ── nothing moves before every photograph is in memory ───────── */
  var bar = document.querySelector('.load-bar i');
  var imgs = Array.prototype.slice.call(root.querySelectorAll('.scene-media img'));
  var done = 0, total = imgs.length, started = false;
  var startOnce = function () {
    if (started) return; started = true;
    setTimeout(begin, 220);
  };
  var one = function (im) {
    return new Promise(function (res) {
      var finish = function () {
        im.classList.add('is-ready');
        /* the blurred stand-in was only there for the load; once the photograph
           itself is up nothing else may show through it */
        if (im.parentNode) im.parentNode.style.backgroundImage = 'none';
        done++;
        if (bar) bar.style.width = Math.round((done / total) * 100) + '%';
        res();
      };
      if (im.complete && im.naturalWidth) { if (im.decode) im.decode().then(finish).catch(finish); else finish(); }
      else {
        im.addEventListener('load', function () { if (im.decode) im.decode().then(finish).catch(finish); else finish(); }, { once: true });
        im.addEventListener('error', finish, { once: true });
      }
    });
  };
  Promise.all(imgs.map(one)).then(startOnce);
  setTimeout(startOnce, 6000);   // never hold the page hostage to a slow photograph
})();
