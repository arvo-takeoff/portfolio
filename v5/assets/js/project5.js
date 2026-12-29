(function () {
  'use strict';
  var P = (window.PROJECTS || []), lang = 'ar';
  function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c];});}
  function t(v){return v ? (v[lang]||v.ar||'') : '';}
  function $(id){return document.getElementById(id);}
  var id = new URLSearchParams(location.search).get('id');
  var p = P.filter(function (x) { return x && x.id === id; })[0];
  if (!p) {
    $('pTitle').textContent = 'المشروع مش موجود';
    $('pSub').textContent = 'ارجع للخزانة واختار مجسم تاني.';
    return;
  }
  document.title = t(p.title) + ' — بورتفوليو';
  $('pNo').textContent = (p.no || '') + ' / ' + String(P.length).padStart(2, '0');
  $('pTitle').textContent = t(p.title);
  $('pSub').textContent = t(p.subtitle);
  var c = p.cover || {};
  if (c.src) {
    $('pCover').src = '../' + c.src;
    if (c.srcset) $('pCover').srcset = c.srcset.split(',').map(function (s) { var b = s.trim().split(' '); return '../' + b[0] + (b[1] ? ' ' + b[1] : ''); }).join(', ');
    $('pCover').alt = (c.alt && (c.alt[lang] || c.alt.ar)) || t(p.title);
  } else { $('pCover').remove(); }
  $('pBody').innerHTML = ((p.overview && (p.overview[lang] || p.overview.ar)) || []).map(function (x) { return '<p>' + esc(x) + '</p>'; }).join('');
  $('pGal').innerHTML = (p.gallery || []).map(function (g) {
    return '<img src="../' + esc(g.src) + '" alt="' + esc((g.alt && (g.alt[lang] || g.alt.ar)) || '') + '" loading="lazy">';
  }).join('');
  var sp = p.spec || {}, rows = [];
  if (sp.category) rows.push(['النوع', t(sp.category)]);
  if (sp.year) rows.push(['السنة', sp.year]);
  if (sp.area) rows.push(['المساحة', sp.area]);
  if (sp.location) rows.push(['المكان', t(sp.location)]);
  if (sp.tools) rows.push(['البرامج', Array.isArray(sp.tools) ? sp.tools.join(' · ') : sp.tools]);
  $('pSpec').innerHTML = rows.map(function (r) { return '<div><dt>' + r[0] + '</dt><dd>' + esc(r[1]) + '</dd></div>'; }).join('');
})();
