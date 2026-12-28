/* Execution clips: lazy source, play only while on screen, full clip in a dialog. */
(function () {
  var vids = [].slice.call(document.querySelectorAll('.exec-v'));
  if (!vids.length) return;
  var canPlay = 'IntersectionObserver' in window;

  function load(v) {
    if (v.dataset.src && !v.src) { v.src = v.dataset.src; v.load(); }
  }

  if (canPlay) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        var v = e.target;
        if (e.intersectionRatio > 0.35) {
          /* the lead clip stays a still poster with our own play button:
             no autoplay, no source fetch until the dialog opens */
          if (v.closest('.exec-lead')) return;
          load(v);
          var pr = v.play();
          if (pr && pr.catch) pr.catch(function () {});
        } else if (!v.paused) {
          v.pause();
        }
      });
    }, { threshold: [0, 0.35, 0.75] });
    vids.forEach(function (v) { io.observe(v); });
  } else {
    vids.forEach(load);
  }

  /* reduced motion: show posters, no autoplay */
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    vids.forEach(function (v) { v.pause(); v.removeAttribute('autoplay'); });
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
