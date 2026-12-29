/* =========================================================================
   v5 motion — doors, reveal, parallax, cursor, page transitions.
   Everything degrades: if GSAP is missing, the page is simply static.
   ========================================================================= */
(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var doc = document.documentElement;
  var veil = document.getElementById('veil');
  var hasGSAP = !!(window.gsap && window.ScrollTrigger);

  function clearVeil() {
    if (veil) { veil.style.transition = 'opacity .55s ease'; veil.style.opacity = '0'; }
  }

  /* ── page transitions ─────────────────────────────────────── */
  function wireLinks() {
    document.querySelectorAll('a[href]').forEach(function (a) {
      var h = a.getAttribute('href');
      if (!h || h.charAt(0) === '#' || a.target === '_blank' || h.indexOf('http') === 0) return;
      a.addEventListener('click', function (e) {
        if (e.metaKey || e.ctrlKey || e.shiftKey) return;
        if (!veil || reduce) return;
        e.preventDefault();
        veil.style.transition = 'opacity .38s ease';
        veil.style.opacity = '1';
        setTimeout(function () { window.location.href = h; }, 380);
      });
    });
  }

  if (!hasGSAP || reduce) {
    clearVeil();
    wireLinks();
    return;
  }

  gsap.registerPlugin(ScrollTrigger);
  doc.classList.add('gsap-ready');

  /* ── cursor ───────────────────────────────────────────────── */
  if (window.matchMedia('(hover:hover) and (pointer:fine)').matches) {
    var cur = document.getElementById('cur'), ring = document.getElementById('curRing');
    if (cur && ring) {
      document.body.classList.add('has-cur');
      var mx = window.innerWidth / 2, my = window.innerHeight / 2, rx = mx, ry = my;
      window.addEventListener('mousemove', function (e) { mx = e.clientX; my = e.clientY; }, { passive: true });
      (function loop() {
        rx += (mx - rx) * 0.14; ry += (my - ry) * 0.14;
        cur.style.transform = 'translate3d(' + mx + 'px,' + my + 'px,0)';
        ring.style.transform = 'translate3d(' + rx + 'px,' + ry + 'px,0)';
        requestAnimationFrame(loop);
      })();
      document.querySelectorAll('a,.model,.hint button').forEach(function (el) {
        el.addEventListener('mouseenter', function () { gsap.to(ring, { scale: 1.9, borderColor: 'rgba(227,200,142,.9)', duration: .35 }); });
        el.addEventListener('mouseleave', function () { gsap.to(ring, { scale: 1, borderColor: 'rgba(198,161,91,.55)', duration: .35 }); });
      });
    }
  }

  /* ── the doors: first motion on the page ──────────────────── */
  var doors = document.getElementById('doors');
  var room = document.querySelector('.room');
  var opened = false;

  function countUp() {
    document.querySelectorAll('.cnt').forEach(function (el) {
      var to = parseFloat(el.getAttribute('data-to')) || 0;
      var plain = el.getAttribute('data-plain') === '1';
      var o = { v: 0 };
      gsap.to(o, {
        v: to, duration: plain ? 1.4 : 1.6, ease: 'power2.out', delay: .1,
        onUpdate: function () { el.textContent = plain ? String(Math.round(o.v)) : String(Math.round(o.v)); }
      });
    });
  }

  function openDoors() {
    if (opened) return;
    opened = true;
    var tl = gsap.timeline({ defaults: { ease: 'power3.inOut' } });
    tl.to(veil, { opacity: 0, duration: .5, ease: 'power2.out' }, 0)
      .to('.doors .glow', { opacity: 1, duration: 1.2, ease: 'power2.out' }, 0)
      .to('.hint', { opacity: 0, y: 10, duration: .4 }, 0)
      .to(room, { scale: 1, duration: 1.9, ease: 'power2.out' }, 0)
      .set(room, { clearProps: 'transform' }, 1.95)
      .to('.door-l', { rotateY: 76, duration: 1.55 }, .05)
      .to('.door-r', { rotateY: -76, duration: 1.55 }, .05)
      .to('.doors', { opacity: 0, duration: .55 }, 1.35)
      .to('.room .wrap > *', { y: 0, opacity: 1, duration: 1, stagger: .1, ease: 'power3.out' }, 1.2)
      .to('.hero h1.name span', { yPercent: 0, opacity: 1, duration: 1.1, stagger: .12, ease: 'power3.out' }, 1.45)
      .add(countUp, 1.5);
    gsap.set(doors, { pointerEvents: 'none' });
    gsap.delayedCall(2.3, function () { ScrollTrigger.refresh(); });
  }

  var isSmall = window.matchMedia('(max-width: 760px)').matches;
  gsap.set(room, { scale: isSmall ? 1 : 1.055, transformOrigin: '50% 0' });
  gsap.set('.room .wrap > *', { opacity: 0, y: 30 });
  if (veil) { veil.style.opacity = '1'; }

  var opener = document.getElementById('openHint');
  if (opener) opener.addEventListener('click', openDoors);
  if (doors) {
    doors.addEventListener('click', openDoors);
    doors.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openDoors(); } });
  }
  /* if the room is not on this page (about / project), just lift the veil */
  if (!doors) { clearVeil(); }

  /* ── hero name: word by word ──────────────────────────────── */
  var nameEl = document.querySelector('.hero h1.name');
  if (nameEl) {
    gsap.set(nameEl.querySelectorAll('span'), { yPercent: 110, opacity: 0 });
  }

  /* ── the cabinet: masked reveal, staggered, then parallax ─── */
  var models = gsap.utils.toArray('.model');
  if (models.length) {
    gsap.set(models, { clipPath: 'inset(0% 0% 100% 0%)', y: 46, opacity: 0 });
    ScrollTrigger.batch(models, {
      start: 'top 88%',
      once: true,
      onEnter: function (batch) {
        gsap.to(batch, {
          clipPath: 'inset(0% 0% 0% 0%)', y: 0, opacity: 1,
          duration: 1.05, stagger: .085, ease: 'power3.out', overwrite: true
        });
      }
    });
    models.forEach(function (m) {
      var img = m.querySelector('img');
      if (!img) return;
      gsap.fromTo(img, { yPercent: -5, scale: 1.12 }, {
        yPercent: 5, scale: 1.12, ease: 'none',
        scrollTrigger: { trigger: m, start: 'top bottom', end: 'bottom top', scrub: .6 }
      });
    });
  }

  /* ── hero plate: slow parallax on the big render ──────────── */
  var plate = document.querySelector('.hero-plate .plate-img img');
  if (plate) {
    gsap.fromTo(plate, { yPercent: -4, scale: 1.1 }, {
      yPercent: 4, scale: 1.1, ease: 'none',
      scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: .8 }
    });
    gsap.from('.hero-plate .plate-num', {
      opacity: 0, x: -40, duration: 1.6, ease: 'power2.out', delay: 2.1
    });
  }

  /* ── studio portrait: same parallax as the project plates ─── */
  var sp = document.querySelector('.studio-plate img');
  if (sp) {
    gsap.fromTo(sp, { yPercent: -3, scale: 1.08 }, {
      yPercent: 3, scale: 1.08, ease: 'none',
      scrollTrigger: { trigger: '.studio-plate', start: 'top bottom', end: 'bottom top', scrub: .6 }
    });
  }

  /* ── section heads and rules drift in ─────────────────────── */
  gsap.utils.toArray('.sec-head, .studio-copy, .card, .page h1, .page h2, .prof, .tl li, .tools li, .spec div, .gal img, .cover').forEach(function (el) {
    gsap.from(el, {
      y: 26, opacity: 0, duration: .9, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 90%', once: true, invalidateOnRefresh: true }
    });
  });

  ScrollTrigger.refresh();
  wireLinks();
})();
