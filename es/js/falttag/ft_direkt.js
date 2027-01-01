/* Fälttåget – direktstart (ft_direkt.js). En adress som öppnar ett enda moment, utan att man spelar sig dit.
   Till för den som arbetar med ett moment i taget. Alla adresser står i MOMENT.md i repots rot.

     falttag.html?moment=kolera             ett av krigets moment (namnen i FT.Mo.FILER)
     falttag.html?moment=officer&m=duarte   med mottagare: ordern (duarte, estigarribia) och sändebuden (peru, bolivia, chile, ecuador)
     falttag.html?moment=chile&steg=3       resan till Chile från en viss del (1 är den första)
     falttag.html?moment=chile&minne=lakare en enda övning ur resan, så som den spelas som ett minne i kriget
     falttag.html?moment=slut&m=svard       ett av sluten (svard, bordet, folket, mildare, historia)
     falttag.html?moment=karta&m=tuyuti     krigsskärmens karta och ruta för en nod i krigets träd (namnen i ft_krig.js)
     falttag.html?moment=karta&m=coimbra&g=seger   berättaren efter noden (g = seger, nederlag eller alla)
     falttag.html?moment=prolog | marsch | maskin | resa | sjoslag | jakt | verkstad | lager | askstenen | narstrid | narbild
     falttag.html?slag=tuyuti               ett slag (ft_ui.js)

   Allt startas på samma sätt som knapparna under Spela fritt, så resultatet räknas inte i kriget.
   Filen ändrar ingenting när adressen saknar ?moment=. */
(function () {
'use strict';
var FT = window.FT, q = location.search, m = /[?&]moment=([a-z_0-9]+)/.exec(q); if (!m || !FT) return;
function par(n) { var r = new RegExp('[?&]' + n + '=([a-z_0-9]+)').exec(q); return r ? r[1] : null; }
var id = m[1], mott = par('m'), steg = par('steg'), minne = par('minne'), grad = par('g');
function hem() { if (FT.UI && FT.UI.tillKampanj) FT.UI.tillKampanj(); }
var EGNA = {
  prolog: function () { FT.Krita.prolog({ knapp: 'Volver ›' }); },
  marsch: function () { FT.MUI.starta(Object.keys(FT.M.SCEN)[0], true); },
  lager: function () { FT.MUI.lagerForeSlag('tuyuti', 'Primera batalla de Tuyutí', hem); },
  maskin: function () { FT.MaskinUI.starta(); },
  resa: function () { FT.ResaUI.starta(); },
  sjoslag: function () { FT.SjoUI.starta(); },
  goya: function () { FT.SjoUI.starta({ slag: 'goya' }); },
  pansar: function () { FT.SjoUI.starta({ slag: 'pansar', pansar: mott || 'lima' }); },
  jakt: function () { FT.Jakt.starta(hem); },
  verkstad: function () { FT.TorkUI.oppna(null); },
  askstenen: function () { window.AV.starta({ fritt: true }); },
  narstrid: function () { window.AV.starta({ fritt: true, strid: true, klar: hem }); },
  narbild: function () { FT.NarUI.bank(hem); },
  slut: function () { if (!FT.KrigUI.slutFritt(mott || 'svard')) okant('el final ' + mott); },
  karta: function () { if (!FT.KrigUI.visaKarta(mott || 'prolog', grad)) okant('el nodo ' + mott); }
};
function namn() { return Object.keys(EGNA).concat(Object.keys(FT.Mo ? FT.Mo.FILER : {})).sort(); }
function okant(vad) {
  var d = document.createElement('div'); d.id = 'ft-direkt-fel'; d.setAttribute('role', 'alert');
  d.style.cssText = 'position:fixed;left:8px;right:8px;top:8px;z-index:99999;background:#2a1a12;color:#f3e6c4;border:1px solid #c9a24a;border-radius:8px;padding:10px 12px;font:15px/1.4 Georgia,serif';
  d.textContent = 'Episodio desconocido: ' + vad + '. Los que hay: ' + namn().join(', ') + '. Ver MOMENT.md.';
  document.body.appendChild(d); d.onclick = function () { d.remove(); };
}
function start() {
  try {
    if (EGNA[id]) { EGNA[id](); return; }
    if (!FT.Mo || !FT.Mo.finns(id) || !FT.KrigUI || !FT.KrigUI.spelaFritt) { okant(id); return; }
    var n = steg ? Math.max(0, parseInt(steg, 10) - 1) : null;
    FT.KrigUI.spelaFritt(id, mott, id === 'chile' && minne ? { minne: minne } : n != null ? { steg: n } : null);
    // Resan till Chile frågar var den ska börja. Står delen i adressen väljs den åt spelaren.
    if (id === 'chile' && n != null) { var forsok = 0, t = setInterval(function () { var b = document.querySelector('.mo-blad .mo-val[data-i="' + n + '"]'); if (b) { clearInterval(t); b.click(); } else if (++forsok > 60 || document.querySelector('.sg-rad')) clearInterval(t); }, 100); }
  } catch (e) { if (window.console) console.error(e); okant(id); }
}
FT.Direkt = { id: id, namn: namn };
if (document.readyState === 'complete') setTimeout(start, 60); else window.addEventListener('load', function () { setTimeout(start, 60); });
})();
