/* =========================================================================
   v4 — the cabinet: doors, shelves, models.
   ========================================================================= */
(function () {
  'use strict';
  var P = (window.PROJECTS || []).filter(function (p) { return p && p.status !== 'draft'; });
  var F = window.PROFILE || {};
  var lang = 'ar';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var doors = document.getElementById('doors');
  var body = document.body;
  var opened = false;

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) {
    return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; }); }
  function t(v) { return v ? (v[lang] || v.ar || '') : ''; }
  function pad(n) { return String(n).padStart(2, '0'); }
  /* صورة البورتريه: <picture> بـ webp و jpg احتياطي، ومقاسين */
  function portraitHTML(F, t, esc) {
    var P = F.portrait;
    if (!P) return '';
    var alt = P.alt ? (P.alt[lang] || P.alt.ar) : '';
    if (typeof P === 'string') return '<img src="' + esc(P) + '" alt="' + esc(alt) + '">';
    return '<picture>' +
      '<source media="(max-width:680px)" type="image/webp" srcset="' + esc(P.webpSmall) + '">' +
      '<source media="(max-width:680px)" srcset="' + esc(P.jpgSmall) + '">' +
      '<source type="image/webp" srcset="' + esc(P.webp) + '">' +
      '<img src="' + esc(P.jpg) + '" alt="' + esc(alt) + '" width="720" height="900" decoding="async">' +
      '</picture>';
  }


  /* ── the shelves: every project becomes a model on a board ────── */
  var perShelf = window.innerWidth >= 1000 ? 4 : (window.innerWidth >= 680 ? 3 : 2);
  var host = document.getElementById('shelves');
  if (host) {
    var html = '';
    for (var i = 0; i < P.length; i += perShelf) {
      var row = P.slice(i, i + perShelf);
      html += '<div class="shelf"><div class="models">' + row.map(function (p) {
        var c = p.cover || {};
        var img = c.src ? '../' + c.src : '';
        var small = c.srcset ? '../' + c.srcset.split(',')[0].trim().split(' ')[0] : img;
        return '<a class="model" href="project.html?id=' + encodeURIComponent(p.id) + '">' +
          '<span class="model-frame"><img src="' + esc(small) + '" alt="' + esc((c.alt && (c.alt[lang] || c.alt.ar)) || t(p.title)) + '" loading="lazy" decoding="async"></span>' +
          '<span class="model-label"><b>' + esc(p.no) + '</b><span>' + esc(t(p.title)) + '</span></span>' +
          '</a>';
      }).join('') + '</div><i class="board" aria-hidden="true"></i></div>';
    }
    host.innerHTML = html;
  }

  /* ── the portrait and the words come from the profile file ────── */
  var nm = document.getElementById('pName');
  if (nm) nm.textContent = t(F.name);
  var rl = document.getElementById('pRole');
  if (rl) rl.textContent = t(F.role);
  var ln = document.getElementById('pLine');
  if (ln) ln.textContent = t(F.line);
  var ini = document.getElementById('pInitial');
  if (ini) ini.textContent = F.initials ? (F.initials[lang] || F.initials.ar) : '';
  var pcard = document.getElementById('pCard');
  if (F.portrait && pcard) {
    pcard.classList.add('has-photo');
    var pin = document.getElementById('pPortrait');
    if (pin) pin.innerHTML = portraitHTML(F, t, esc);
    var cap = document.getElementById('pCaption');
    if (cap) cap.remove();
  }

  /* ── the contact card reads from the same profile file ───────── */
  var list = document.getElementById('contactList');
  if (list && F.contact) {
    var rows = [];
    if (F.contact.email) rows.push(['email', '<a href="mailto:' + esc(F.contact.email) + '">' + esc(F.contact.email) + '</a>']);
    if (F.contact.phone) {
      var waDigits = String(F.contact.phone).replace(/[^\d]/g, '').replace(/^0+/, '');
      var waNum = waDigits.indexOf('20') === 0 ? waDigits : '20' + waDigits;
      rows.push(['phone', '<a href="tel:' + esc(F.contact.phone) + '" dir="ltr">' + esc(F.contact.phone) + '</a>'
        + '<a class="wa-inline" href="https://wa.me/' + waNum + '" target="_blank" rel="noopener">واتساب</a>']);
    }
    if (F.contact.instagram && F.contact.instagram.handle) rows.push(['instagram', F.contact.instagram.url
      ? '<a href="' + esc(F.contact.instagram.url) + '" rel="noopener">' + esc(F.contact.instagram.handle) + '</a>'
      : esc(F.contact.instagram.handle)]);
    if (F.contact.behance && F.contact.behance.url) rows.push(['behance',
      '<a href="' + esc(F.contact.behance.url) + '" target="_blank" rel="noopener noreferrer">' + esc(F.contact.behance.label || 'Behance') + '</a>']);
    list.innerHTML = rows.map(function (r) { return '<dt>' + r[0] + '</dt><dd>' + r[1] + '</dd>'; }).join('');
  }

  /* ── open the doors ──────────────────────────────────────────── */
  function openDoors() {
    if (opened) return;
    opened = true;
    /* the room comes up behind the doors as they swing, so the screen is never
       an empty page while they move */
    body.classList.add('is-open', 'lit');
    body.style.overflow = '';
    window.scrollTo(0, 0);
    if (doors) doors.setAttribute('aria-hidden', 'true');
    var hint = document.getElementById('openHint');
    if (hint) hint.setAttribute('aria-hidden', 'true');
    setTimeout(function () {
      if (doors) doors.style.visibility = 'hidden';
    }, reduce ? 0 : 1500);
  }
  function closeDoors() {
    opened = false;
    body.classList.remove('is-open', 'lit');
    body.style.overflow = 'hidden';
    if (doors) { doors.style.visibility = 'visible'; doors.removeAttribute('aria-hidden'); }
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  }
  var opener = document.getElementById('openHint');
  if (opener) opener.addEventListener('click', openDoors);
  if (doors) {
    doors.addEventListener('click', openDoors);
    doors.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openDoors(); } });
  }
  var closer = document.getElementById('closeCabinet');
  if (closer) closer.addEventListener('click', function (e) { e.preventDefault(); closeDoors(); });

  body.style.overflow = 'hidden';
  if (reduce) openDoors();

  /* ── a small parallax on the models, never on the text ───────── */
  if (!reduce) {
    var px = 0, py = 0, tx = 0, ty = 0, raf = null;
    var models = Array.prototype.slice.call(document.querySelectorAll('.model-frame'));
    window.addEventListener('mousemove', function (e) {
      tx = (e.clientX / window.innerWidth - .5); ty = (e.clientY / window.innerHeight - .5);
      if (raf) return;
      raf = requestAnimationFrame(function () {
        raf = null; px += (tx - px) * .08; py += (ty - py) * .08;
        models.forEach(function (m, i) {
          var d = 3 + (i % 3);
          m.style.transform = 'translate3d(' + (px * d).toFixed(2) + 'px,' + (py * d).toFixed(2) + 'px,0)';
        });
      });
    }, { passive: true });
  }
})();
