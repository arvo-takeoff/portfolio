/* =========================================================================
   VISITS — عداد الزوار.
   بيقرأ من /api/visits (Cloudflare Pages Function). أول زيارة في الجلسة
   بتزوّد العداد، وبعدها القراءة بس. لو الخدمة وقعت، الصفحة بتفضل شغالة
   وبتورّي آخر رقم معروف (أو 620 لو مفيش حاجة محفوظة).
   ========================================================================= */
(function () {
  var el = document.getElementById('visitN');
  if (!el) return;

  var BASE = 620;
  var shown = BASE;

  function paint(n) {
    shown = n;
    el.textContent = String(n);
  }

  function stored(key, store) {
    try { return store.getItem(key); } catch (e) { return null; }
  }
  function save(key, value, store) {
    try { store.setItem(key, value); } catch (e) {}
  }

  var last = parseInt(stored('arvo-visits', window.localStorage), 10);
  paint(isFinite(last) && last > 0 ? last : BASE);

  var counted = stored('arvo-visits-counted', window.sessionStorage) === '1';

  var ctl = window.AbortController ? new AbortController() : null;
  var timer = setTimeout(function () { if (ctl) ctl.abort(); }, 4000);

  fetch('/api/visits' + (counted ? '?peek=1' : ''), {
    cache: 'no-store',
    signal: ctl ? ctl.signal : undefined
  })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (j) {
      clearTimeout(timer);
      if (!j || !j.ok || !j.visits) return;
      paint(j.visits);
      save('arvo-visits', String(j.visits), window.localStorage);
      if (!counted) save('arvo-visits-counted', '1', window.sessionStorage);
    })
    .catch(function () { clearTimeout(timer); });
})();
