// Gemensamt för språkverktygen: hittar varje text som spelaren kan få se i koden.
// En sträng delas upp i bitar: HTML-taggar lämnas i fred, texten mellan dem är en bit, och title/aria-label/placeholder/alt är egna bitar.
var fs = require('fs'), path = require('path'), cp = require('child_process'), rot = path.join(__dirname, '..');
var acorn; try { acorn = require('acorn'); } catch (e) { acorn = require('./acorn.js'); }      // MIT, se acorn_LICENSE.txt
exports.rot = rot;
exports.SPRAK = ['es', 'en'];      // språken som byggs ur svenskan: varje språk har sprak/<språk>.json, sprak/<språk>_kort.json och en egen mapp med kopian
exports.filer = function () {
  return cp.execSync("git ls-files -co --exclude-standard 'js/*.js' '*.html'", { cwd: rot }).toString().trim().split('\n').filter(function (f) { return !/^js\/lib\/|^arkiv\/|^js\/sprak|^(es|en)\//.test(f); });
};
var ATTR = /\b(title|aria-label|placeholder|alt|data-tips|data-tip)="([^"]*)"/g;
// → [{t: text, i: start, n: längd}] : bitarna i en sträng, utan inledande och avslutande blanksteg
exports.bitar = function (s) {
  var ut = [], i = 0, L = s.length;
  function lagg(a, b) { var t = s.slice(a, b), f = /^(\s|&nbsp;)*/.exec(t)[0].length, u = t.replace(/(\s|&nbsp;)+$/, ''); if (u.length > f) ut.push({ t: u.slice(f), i: a + f, n: u.length - f }); }
  function tagg(a, b) { var m, r = new RegExp(ATTR.source, 'g'), x = s.slice(a, b); while ((m = r.exec(x))) { var p = a + m.index + m[0].length - 1 - m[2].length; lagg(p, p + m[2].length); } var o = /\b(title|aria-label|placeholder|alt)="([^"]*)$/.exec(x); if (o && b === L) lagg(b - o[2].length, b); }
  // strängen kan börja mitt i en tagg: '" class="x">Text'
  var g = s.indexOf('>'), l = s.search(/<[a-zA-Z\/!]/);
  if (g >= 0 && (l < 0 || g < l) && /^[^<>]*["'=\/]?[^<>]*>/.test(s) && /^("|'|\s*[\w-]+=|\s*\/?>|[^<>]*")/.test(s)) { tagg(0, g + 1); var q = /^([^"<>]*[A-Za-zåäöÅÄÖ][^"<>]*)"/.exec(s); if (q && /[åäöÅÄÖ]|\s\S/.test(q[1])) lagg(0, q[1].length); i = g + 1; }
  while (i < L) {
    var m = /<[a-zA-Z\/!]/.exec(s.slice(i)), a = m ? i + m.index : L; if (a > i) lagg(i, a); if (a >= L) break;
    var e = s.indexOf('>', a); if (e < 0) { tagg(a, L); break; } tagg(a, e + 1); i = e + 1;
  }
  return ut;
};
// ser biten ut som text för en människa?
exports.text = function (t) {
  if (!/[A-Za-zåäöÅÄÖ]{2}/.test(t)) return false;
  if (/^(#|\.|--|https?:|data:|rgba?\(|hsla?\(|url\(|[mMLlZzCcQqAaHhVvSsTt][\d\s.,-]+)/.test(t) && !/[åäö]/.test(t)) return false;
  if (/[{};]\s*$|\{[^}]*:|:\s*[\d.#]+(px|em|%|s)?\s*;|^\s*[\w-]+\s*:\s*[^ ]+;/.test(t)) return false;
  if (/\d+px\b.*(Georgia|Arial|serif|system-ui|monospace|Impact|Courier|Times|sans|Trebuchet|Verdana|Palatino|Cinzel)/i.test(t) || /^(bold|italic|normal|\d+px)\s/.test(t) && /(Georgia|Arial|serif|px)/.test(t) && t.length < 60) return false;
  if (/^[\w-]+\.(js|mp3|jpg|png|json|html|css)$/.test(t) || /^(js|ljud|portraits|assets|bild)\//.test(t)) return false;
  return true;
};
exports.sokert = function (t) { return /[åäöÅÄÖ]/.test(t) || /[A-Za-z]\s+[A-Za-z]/.test(t) || /^["“”'–—(¡¿]?\s?[A-Z][a-z]{2,}/.test(t) || /[a-z][.!?:,]($|\s)/.test(t); };
exports.strangar = function (src, f, cb) {      // cb(nod, varde, foralder, mall?) för varje sträng
  var ast; try { ast = acorn.parse(src, { ecmaVersion: 2022, ranges: false }); } catch (e) { ast = acorn.parse(src, { ecmaVersion: 2022, sourceType: 'module' }); }
  (function w(x, p, pk) {
    if (!x || typeof x !== 'object') return; if (Array.isArray(x)) { x.forEach(function (y) { w(y, p, pk); }); return; }
    if (x.type === 'Literal' && typeof x.value === 'string') cb(x, x.value, p, pk);
    else if (x.type === 'TemplateElement') cb(x, x.value.cooked || '', p, pk, true);
    for (var k in x) if (k !== 'type' && k !== 'start' && k !== 'end' && k !== 'value' && x[k] && typeof x[k] === 'object') w(x[k], x, k); else if (k === 'value' && x[k] && x[k].type) w(x[k], x, k);
  })(ast, null, '');
};
// används strängen som nyckel eller i en jämförelse, och inte för att visas?
exports.logik = function (x, p, pk) {
  if (!p) return true;
  if (p.type === 'Property' && pk === 'key' && !p.computed) return true;
  if (p.type === 'MemberExpression' && pk === 'property') return true;
  if (p.type === 'BinaryExpression' && /^(===|!==|==|!=|in)$/.test(p.operator)) return true;
  if (p.type === 'SwitchCase' || p.type === 'ExpressionStatement' || p.type === 'ImportDeclaration') return true;
  if (p.type === 'CallExpression' && pk === 'arguments') { var n = p.callee.property ? p.callee.property.name : p.callee.name; if (/^(getElementById|querySelector|querySelectorAll|addEventListener|removeEventListener|getAttribute|removeAttribute|createElement|createElementNS|closest|matches|getItem|setItem|removeItem|require|getContext|indexOf|lastIndexOf|includes|startsWith|endsWith|split|join|add|remove|toggle|contains|setProperty|\$)$/.test(n || '') && !(n === 'join' || n === 'add' && x.value && /\s/.test(x.value))) return n === 'indexOf' || n === 'includes' || n === 'split' || n === 'startsWith' ? 'jamfor' : true; if (n === 'setAttribute' && p.arguments[0] === x) return true; }
  return false;
};
exports.html = function (src) {      // sidans fasta text, utan skript och stilmallar → [{t}]
  var u = src.replace(/<(script|style)\b[\s\S]*?<\/\1>/g, function (m) { return '<i>' + ' '.repeat(Math.max(0, m.length - 7)) + '</i>'; }).replace(/<!--[\s\S]*?-->/g, '<i></i>'), ut = exports.bitar(u); var d = /<meta name="description" content="([^"]*)"/.exec(src); if (d) ut.push({ t: d[1] }); return ut;
};
exports.skript = function (src) { var r = /<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/g, m, ut = []; while ((m = r.exec(src))) if (m[1].trim()) ut.push({ i: m.index + m[0].indexOf('>') + 1, s: m[1] }); return ut; };
exports.norm = function (t) { return String(t).toLowerCase().replace(/<[^>]*>/g, '').replace(/[^a-z0-9åäöéñáíóúü]/g, ''); };
exports.summa = function (t) { var h = 5381, i; for (i = 0; i < t.length; i++) h = (h * 33 ^ t.charCodeAt(i)) >>> 0; return h.toString(36); };
