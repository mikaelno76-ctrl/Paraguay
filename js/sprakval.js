/* Språkvalet: tre små flaggor som byter språk. Laddas direkt efter js/sprak.js, med en vanlig script-tagg (inte SKRIPT),
   eftersom filen är densamma på alla språk. Varje språk heter som det heter på sitt eget språk.

   Spanskan har Paraguays flagga och inte Spaniens: det är Paraguays krig som spelas, och det är paraguayansk spanska som
   talas i spelet. En liten pil pekar på den.

   SPRAKVAL(element) ritar valet i elementet. Finns det ett element med id="sprakval" när sidan är laddad ritas det där. */
(function () {
'use strict';
// Flaggorna är ritade i kod. Sverige: blå med gult kors. Storbritannien: unionsflaggan, förenklad. Paraguay: rött, vitt och blått
// med riksvapnet antytt som en gul stjärna i en grön krans.
var FLAGGA = {
  sv: '<svg viewBox="0 0 32 20" aria-hidden="true"><rect width="32" height="20" fill="#006aa7"/><rect x="10" width="4" height="20" fill="#fecc02"/><rect y="8" width="32" height="4" fill="#fecc02"/></svg>',
  en: '<svg viewBox="0 0 60 30" aria-hidden="true" preserveAspectRatio="none"><clipPath id="sv-uk"><rect width="60" height="30"/></clipPath><g clip-path="url(#sv-uk)"><rect width="60" height="30" fill="#012169"/>' +
    '<path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" stroke-width="6"/><path d="M0,0 L60,30 M60,0 L0,30" stroke="#c8102e" stroke-width="2.4"/>' +
    '<path d="M30,0 V30 M0,15 H60" stroke="#fff" stroke-width="10"/><path d="M30,0 V30 M0,15 H60" stroke="#c8102e" stroke-width="6"/></g></svg>',
  es: '<svg viewBox="0 0 33 20" aria-hidden="true"><rect width="33" height="20" fill="#fff"/><rect width="33" height="6.67" fill="#d52b1e"/><rect y="13.33" width="33" height="6.67" fill="#0038a8"/>' +
    '<circle cx="16.5" cy="10" r="2.5" fill="#fff" stroke="#2f7d32" stroke-width="0.9"/><path d="M16.5,8.5 L16.9,9.6 L18,9.6 L17.1,10.3 L17.45,11.4 L16.5,10.75 L15.55,11.4 L15.9,10.3 L15,9.6 L16.1,9.6 Z" fill="#f2b705"/></svg>'
};
var NAMN = { sv: 'Svenska', en: 'English', es: 'Español' }, ORDNING = ['sv', 'en', 'es'];
var PIL = '<svg class="sv-pil" viewBox="0 0 26 20" aria-hidden="true"><path d="M2,4 C8,15 14,16 22,11" fill="none" stroke="#e0c46a" stroke-width="1.8" stroke-linecap="round"/><path d="M17,8.5 L22.6,10.8 L19.2,15.6" fill="none" stroke="#e0c46a" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
var stil = false;
function stilen() {
  if (stil) return; stil = true;
  var st = document.createElement('style');
  st.textContent = '.sprakval{display:flex;align-items:flex-start;justify-content:flex-end;gap:7px;font-family:Georgia,"Times New Roman",serif}' +
    '.sprakval button{background:none;border:0;padding:2px 3px 3px;margin:0;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:3px;color:#b9aa82;font-family:inherit;font-size:10.5px;line-height:1;border-radius:6px;min-width:44px}' +
    '.sprakval button svg{width:33px;height:21px;display:block;border-radius:3px;box-shadow:0 0 0 1px rgba(0,0,0,.55),0 1px 3px rgba(0,0,0,.5);opacity:.72}' +
    '.sprakval button:hover svg,.sprakval button:focus-visible svg{opacity:1}' +
    '.sprakval button.vald{color:#f3e2a0}.sprakval button.vald svg{opacity:1;box-shadow:0 0 0 2px #e0c46a,0 1px 4px rgba(0,0,0,.6)}' +
    '.sprakval .sv-pil{width:24px;height:19px;margin:1px -5px 0 -2px;flex:none}';
  document.head.appendChild(st);
}
window.SPRAKVAL = function (el) {
  if (!el) return; stilen();
  var nu = window.SPRAK || 'es';
  el.className = (el.className ? el.className + ' ' : '') + 'sprakval';
  el.setAttribute('role', 'group'); el.setAttribute('aria-label', 'Språk · Language · Idioma');
  el.innerHTML = ORDNING.map(function (k) {
    return (k === 'es' ? PIL : '') + '<button type="button" data-sprak="' + k + '" lang="' + k + '"' + (k === nu ? ' class="vald" aria-pressed="true"' : ' aria-pressed="false"') + ' title="' + NAMN[k] + '">' + FLAGGA[k] + '<span>' + NAMN[k] + '</span></button>';
  }).join('');
  el.onclick = function (e) { var b = e.target.closest ? e.target.closest('button[data-sprak]') : null; if (b && b.getAttribute('data-sprak') !== nu && window.SPRAK_VALJ) window.SPRAK_VALJ(b.getAttribute('data-sprak')); };
};
function start() { var e = document.getElementById('sprakval'); if (e && !e.firstChild) window.SPRAKVAL(e); }
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
