(function () {
  'use strict';
  var F = window.PROFILE || {}, lang = 'ar';
  function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c];});}
  function t(v){return v ? (v[lang]||v.ar||'') : '';}
  function $(id){return document.getElementById(id);}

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
    if (F.contact.phone) rows.push(['phone', '<a href="tel:' + esc(F.contact.phone) + '" dir="ltr">' + esc(F.contact.phone) + '</a>']);
    if (F.contact.instagram && F.contact.instagram.handle) rows.push(['instagram', F.contact.instagram.url
      ? '<a href="' + esc(F.contact.instagram.url) + '" rel="noopener">' + esc(F.contact.instagram.handle) + '</a>'
      : esc(F.contact.instagram.handle)]);
    if (F.contact.linkedin && F.contact.linkedin.url) rows.push(['linkedin', '<a href="' + esc(F.contact.linkedin.url) + '" rel="noopener">' + esc(F.contact.linkedin.label || 'LinkedIn') + '</a>']);
    list.innerHTML = rows.map(function (r) { return '<dt>' + r[0] + '</dt><dd>' + r[1] + '</dd>'; }).join('');
  }
  if (F.portrait && $('aPortrait')) {
    $('aPortrait').innerHTML = '<img src="' + esc(F.portrait) + '" alt="' + esc(t(F.fullName)) + '" style="width:100%;height:100%;object-fit:cover">';
  }
})();
