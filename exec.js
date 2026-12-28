/* Execution clips: tap to play inline, full clip in a dialog.
   Playback never depends on autoplay: any tap loads and plays, and a play
   glyph sits over every clip that is not currently playing. */
(function () {
  var vids = [].slice.call(document.querySelectorAll('.exec-v'));
  if (!vids.length) return;

  var reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var canObserve = 'IntersectionObserver' in window;

  function load(v) {
    if (v.dataset.src && !v.src) { v.src = v.dataset.src; v.load(); }
  }

  function glyphFor(v) {
    var media = v.closest('.exec-media');            /* the lead clip */
    if (media) return media.querySelector('.exec-play');

    var wrap = v.parentNode;
    if (!wrap.classList || !wrap.classList.contains('v-media')) {
      wrap = document.createElement('div');
      wrap.className = 'v-media';
      v.parentNode.insertBefore(wrap, v);
      wrap.appendChild(v);
    }
    var g = wrap.querySelector('.v-tap');
    if (!g) {
      g = document.createElement('span');
      g.className = 'v-tap';
      g.setAttribute('aria-hidden', 'true');
      g.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg>';
      wrap.appendChild(g);
    }
    return g;
  }

  function paint(v) {
    var g = glyphFor(v);
    if (g) g.classList.toggle('is-off', !v.paused);
  }

  function toggle(v) {
    if (v.paused) {
      load(v);
      var pr = v.play();
      if (pr && pr.catch) pr.catch(function () {});
    } else {
      v.pause();
    }
  }

  vids.forEach(function (v) {
    /* the lead clip is deliberately left alone: still poster, its own
       button, full clip in the dialog */
    if (v.closest('.exec-media')) return;
    glyphFor(v);
    paint(v);
    v.addEventListener('play', function () { paint(v); });
    v.addEventListener('pause', function () { paint(v); });
    v.addEventListener('ended', function () { paint(v); });
    v.addEventListener('click', function () { toggle(v); });
  });

  /* autoplay is an extra, never the only way in: it is skipped for the lead
     clip and whenever reduced motion is on */
  if (canObserve) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        var v = e.target;
        if (e.intersectionRatio > 0.35) {
          if (reduce || v.closest('.exec-lead')) return;
          load(v);
          var pr = v.play();
          if (pr && pr.catch) pr.catch(function () {});
        } else if (!v.paused) {
          v.pause();
        }
      });
    }, { threshold: [0, 0.35, 0.75] });
    vids.forEach(function (v) { io.observe(v); });
  }

  /* full clip dialog */
  var dlg = document.querySelector('.vd');
  if (!dlg) return;
  var dv = dlg.querySelector('video');
  var close = dlg.querySelector('.vd-close');
  function openFull(src, title) {
    dv.src = src;
    dv.setAttribute('aria-label', title || 'فيديو');
    dlg.hidden = false;
    dlg.classList.add('is-open');
    document.documentElement.style.overflow = 'hidden';
    dv.play().catch(function () {});
  }
  function shut() {
    dv.pause(); dv.removeAttribute('src'); dv.load();
    dlg.classList.remove('is-open'); dlg.hidden = true;
    document.documentElement.style.overflow = '';
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.exec-more, .exec-play');
    if (b) { openFull(b.dataset.full, b.getAttribute('aria-label') || b.dataset.title); }
  });
  close.addEventListener('click', shut);
  dlg.addEventListener('click', function (e) { if (e.target === dlg) shut(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !dlg.hidden) shut(); });
})();
