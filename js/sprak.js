/* Språket: svenska (sv), engelska (en) eller spanska (es). Spanska om inget annat är valt. ?sprak=sv, ?sprak=en eller ?sprak=es
   väljer, och valet sparas. Laddas först på varje sida. Sidan laddar sedan sina skript med SKRIPT('js/…'): på spanska hämtas de
   ur es/js/… och på engelska ur en/js/…. De översatta versionerna byggs av verktyg/oversatt.js. Svenskan är källan.
   SPRAK_VALJ('sv' | 'en' | 'es') byter språk och laddar om sidan. */
(function () {
'use strict';
var FINNS = { sv: 1, en: 1, es: 1 };
var q = /[?&]sprak=(sv|en|es)\b/.exec(location.search), s = q && q[1];
try { if (s) localStorage.setItem('paraguay_sprak', s); else s = localStorage.getItem('paraguay_sprak'); } catch (e) {}
window.SPRAK_VALT = !!(s && FINNS[s]);      // har spelaren själv valt språk någon gång?
s = window.SPRAK = FINNS[s] ? s : 'es';
var rot = document.documentElement; rot.lang = s;
window.SPRAK_VALJ = function (n) { if (!FINNS[n]) return; try { localStorage.setItem('paraguay_sprak', n); } catch (e) {} var u = location.pathname + location.search.replace(/([?&])sprak=\w+&?/, '$1').replace(/[?&]$/, ''); location.href = u + location.hash; if (location.hash) location.reload(); };
function rensa(t) { return t.replace(/\s+/g, ' ').trim(); }
function ett(t) { var D = window.SPRAK_SIDA, k = D && rensa(t); return k && D.hasOwnProperty(k) ? D[k] : null; }
function sida() {      // sidans fasta text, innan något skript har läst den
  if (s === 'sv' || !window.SPRAK_SIDA) return;
  var w = document.createTreeWalker(rot, NodeFilter.SHOW_TEXT), n, t; while ((n = w.nextNode())) { if (/^(SCRIPT|STYLE)$/.test(n.parentNode.nodeName)) continue; t = ett(n.nodeValue); if (t != null) n.nodeValue = /^\s*/.exec(n.nodeValue)[0] + t + /\s*$/.exec(n.nodeValue)[0]; }
  Array.prototype.forEach.call(document.querySelectorAll('[title],[aria-label],[placeholder],[alt],meta[name=description]'), function (e) { ['title', 'aria-label', 'placeholder', 'alt', 'content'].forEach(function (a) { var v = e.getAttribute(a), u = v && ett(v); if (u != null) e.setAttribute(a, u); }); });
}
window.SKRIPT = function () { sida(); document.write(Array.prototype.map.call(arguments, function (f) { return '<script src="' + (s === 'sv' || /^js\/lib\//.test(f) ? '' : s + '/') + f + '"><\/script>'; }).join('')); };
if (s !== 'sv') {
  rot.style.visibility = 'hidden'; var visa = function () { sida(); rot.style.visibility = ''; };
  document.addEventListener('DOMContentLoaded', visa); setTimeout(visa, 4000);
  document.write('<script src="' + s + '/js/sidor.js"><\/script>');
}
})();
