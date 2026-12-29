(function () {
  'use strict';
  var F = window.PROFILE || {}, lang = 'ar';
  function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c];});}
  function t(v){return v ? (v[lang]||v.ar||'') : '';}
  function $(id){return document.getElementById(id);}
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


  if ($('aName')) $('aName').textContent = t(F.fullName) || t(F.name);
  if ($('aLine')) $('aLine').textContent = t(F.line);
  if ($('aInitial')) $('aInitial').textContent = F.initials ? (F.initials[lang]||F.initials.ar) : '';
  if ($('aPending')) $('aPending').hidden = !F.placeholder;

  if ($('aBio')) {
    $('aBio').innerHTML = ((F.bio && (F.bio[lang]||F.bio.ar)) || []).map(function (p) {
      return '<p>' + esc(p) + '</p>';
    }).join('');
  }
  if ($('aTl')) {
    $('aTl').innerHTML = (F.timeline || []).map(function (r) {
      var place = r.place ? t(r.place) : '';
      return '<li><span class="y">' + esc(r.year || '') + '</span><span><b>' + esc(t(r)) + '</b>' +
        (place ? '<span>' + esc(place) + '</span>' : '') + '</span></li>';
    }).join('');
  }
  if ($('aTools')) {
    $('aTools').innerHTML = (F.tools || []).map(function (x) { return '<li>' + esc(t(x)) + '</li>'; }).join('');
  }
  var list = $('contactList');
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
  if (F.portrait && $('aPortrait')) {
    var holder = $('aPortrait');
    holder.classList.add('has-photo');
    var pin = $('aPortraitIn');
    if (pin) pin.innerHTML = portraitHTML(F, t, esc);
  }
})();
