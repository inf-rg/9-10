/* Basis aller Seiten (inf-rg/9-10): Kartenformat skalieren, Lernstand im Browser,
   Sichern als JSON-Datei, Menü, Prüfen von Antworten über SHA-256-Hashes.
   Klassisches Skript, keine Module. Lizenz: CC BY-NC-SA 4.0, Carsten Reinhardt, Rhein-Gymnasium Köln. */
var KR = (function(){
  'use strict';
  var KEY = 'inf-rg-9-10:lernstand';
  var VERSION = 1;

  /* ---------- kleine Helfer ---------- */
  function esc(s){ return String(s == null ? '' : s).replace(/[&<>"']/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }
  function $(sel, root){ return (root || document).querySelector(sel); }
  function $all(sel, root){ return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function h(tag, attrs, html){
    var e = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function(k){
      if (k === 'class') e.className = attrs[k];
      else if (k.slice(0,2) === 'on') e.addEventListener(k.slice(2), attrs[k]);
      else e.setAttribute(k, attrs[k]);
    });
    if (html != null) e.innerHTML = html;
    return e;
  }
  function param(name){ var m = new RegExp('[?&]' + name + '=([^&]*)').exec(location.search); return m ? decodeURIComponent(m[1]) : null; }
  function heute(){ var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth()+1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }

  /* ---------- Anpassung an den Bildschirm ----------
     Ausgelegt ist alles für das iPad quer (1024 × 768). Auf anderen Geräten füllt die Karte den ganzen Bildschirm:
     Die Schrift wird so skaliert, dass mindestens 800 Pixel Breite und 768 Pixel Höhe Platz haben – auf einem
     Breitbild wird die Karte breiter, im Hochformat höher. Auf kleinen Bildschirmen (Smartphone) gibt es keine
     Skalierung, sondern eine einspaltige Ansicht (Klasse »klein« am <html>). */
  var SKALA = 1;
  function scale(){
    var st = document.getElementById('stage'); if (!st) return;
    var w = window.innerWidth, hh = window.innerHeight;
    var klein = w < 640 || hh < 480;
    document.documentElement.classList.toggle('klein', klein);
    SKALA = klein ? 1 : Math.min(w / 800, hh / 768);
    document.documentElement.classList.toggle('hoch', !klein && hh / SKALA > w / SKALA * 1.1);
    st.style.width = (w / SKALA) + 'px';
    st.style.height = (hh / SKALA) + 'px';
    st.style.transform = SKALA === 1 ? 'none' : 'scale(' + SKALA + ')';
    try { window.dispatchEvent(new CustomEvent('kartegroesse')); } catch(e){}
  }
  window.addEventListener('resize', scale);

  /* ---------- SHA-256 (eigene Umsetzung, läuft auch unter file://) ---------- */
  function sha256(ascii){
    function rr(v, n){ return (v >>> n) | (v << (32 - n)); }
    var bytes = unescape(encodeURIComponent(ascii));
    var K = [], H = [], primes = [], cand = 2;
    while (primes.length < 64){ var isP = true; for (var i = 0; i < primes.length && primes[i]*primes[i] <= cand; i++) if (cand % primes[i] === 0){ isP = false; break; } if (isP) primes.push(cand); cand++; }
    for (i = 0; i < 64; i++){ var p = primes[i]; if (i < 8) H[i] = (Math.pow(p, 1/2) * 4294967296) | 0; K[i] = (Math.pow(p, 1/3) * 4294967296) | 0; }
    var l = bytes.length * 8; bytes += '\x80';
    while (bytes.length % 64 !== 56) bytes += '\x00';
    var w = [];
    for (i = 0; i < bytes.length; i++) w[i >> 2] |= bytes.charCodeAt(i) << ((3 - i % 4) * 8);
    w[w.length] = (l / 4294967296) | 0; w[w.length] = l | 0;
    for (var j = 0; j < w.length; j += 16){
      var W = w.slice(j, j + 16), a = H.slice(0);
      for (i = 0; i < 64; i++){
        if (i >= 16){ var w15 = W[i-15], w2 = W[i-2];
          W[i] = (W[i-16] + (rr(w15,7) ^ rr(w15,18) ^ (w15 >>> 3)) + W[i-7] + (rr(w2,17) ^ rr(w2,19) ^ (w2 >>> 10))) | 0; }
        var e = a[4], t1 = a[7] + (rr(e,6) ^ rr(e,11) ^ rr(e,25)) + ((e & a[5]) ^ (~e & a[6])) + K[i] + W[i];
        var t2 = (rr(a[0],2) ^ rr(a[0],13) ^ rr(a[0],22)) + ((a[0] & a[1]) ^ (a[0] & a[2]) ^ (a[1] & a[2]));
        a = [(t1 + t2) | 0].concat(a); a[4] = (a[4] + t1) | 0; a.length = 8;
      }
      for (i = 0; i < 8; i++) H[i] = (H[i] + a[i]) | 0;
    }
    var out = '';
    for (i = 0; i < 8; i++) out += ('00000000' + (H[i] >>> 0).toString(16)).slice(-8);
    return out;
  }
  /* Antworten vergleichbar machen: Großbuchstaben, Umlaute ausschreiben, nur A–Z und 0–9 */
  function norm(s){
    return String(s || '').toUpperCase().replace(/Ä/g,'AE').replace(/Ö/g,'OE').replace(/Ü/g,'UE').replace(/ß/g,'SS').replace(/[^A-Z0-9]/g,'');
  }
  /* Die Lösung steht nur als Hash im Code: sha256("uv94:" + id + ":" + Antwort) */
  function pruefe(id, wert, hash){ return sha256('uv94:' + id + ':' + wert) === hash; }

  /* ---------- Lernstand ---------- */
  var LS = null;
  function leer(){ return { app:'inf-rg-9-10', version:VERSION, name:'', angelegt:new Date().toISOString(), karten:{}, conceptmap:{knoten:[], kanten:[]}, reihe:{}, strategiekarte:{}, rueckmeldung:{} }; }
  function laden(){
    if (LS) return LS;
    try { LS = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch(e){ LS = null; }
    if (!LS || LS.app !== 'inf-rg-9-10') LS = leer();
    ['karten','reihe','strategiekarte','rueckmeldung'].forEach(function(k){ if (!LS[k]) LS[k] = {}; });
    if (!LS.conceptmap) LS.conceptmap = {knoten:[], kanten:[]};
    return LS;
  }
  var timer = null;
  function speichern(){
    laden(); LS.geaendert = new Date().toISOString();
    clearTimeout(timer);
    timer = setTimeout(function(){ try { localStorage.setItem(KEY, JSON.stringify(LS)); } catch(e){} }, 150);
  }
  function sofort(){ clearTimeout(timer); try { localStorage.setItem(KEY, JSON.stringify(laden())); } catch(e){} }
  window.addEventListener('pagehide', sofort);
  function karte(n){ laden(); if (!LS.karten[n]) LS.karten[n] = { schritt:0, antworten:{}, geprueft:{}, hilfe:[], fertig:false }; var k = LS.karten[n]; ['antworten','geprueft'].forEach(function(x){ if (!k[x]) k[x] = {}; }); if (!k.hilfe) k.hilfe = []; return k; }
  function status(n){ var k = laden().karten[n]; if (!k) return ''; return k.fertig ? 'done' : 'work'; }

  function dateiname(){ var n = norm(laden().name).toLowerCase() || 'ohne-name'; return 'lernstand-' + n + '-' + heute() + '.json'; }
  function exportieren(){
    sofort();
    var blob = new Blob([JSON.stringify(laden(), null, 1)], {type:'application/json'});
    var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = dateiname();
    document.body.appendChild(a); a.click(); setTimeout(function(){ URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }
  function importieren(fertig){
    var inp = document.createElement('input'); inp.type = 'file'; inp.accept = '.json,application/json';
    inp.onchange = function(){
      var f = inp.files[0]; if (!f) return;
      var r = new FileReader();
      r.onload = function(){
        try {
          var d = JSON.parse(r.result);
          if (!d || d.app !== 'inf-rg-9-10') throw new Error('falsch');
          LS = d; laden(); sofort(); if (fertig) fertig(true); else location.reload();
        } catch(e){ alert('Diese Datei ist kein Lernstand der Kryptographie-Karten.'); }
      };
      r.readAsText(f);
    };
    inp.click();
  }
  function abmelden(){
    if (!confirm('Erst wird dein Lernstand als Datei gesichert. Danach wird er von diesem Gerät gelöscht. Fortfahren?')) return;
    exportieren();
    setTimeout(function(){ try { localStorage.removeItem(KEY); } catch(e){} LS = null; location.href = startPfad(); }, 900);
  }
  function neu(){
    if (!confirm('Wirklich neu beginnen? Alle Eingaben auf diesem Gerät werden gelöscht. Sichere vorher deinen Lernstand als Datei.')) return;
    try { localStorage.removeItem(KEY); } catch(e){} LS = null; location.href = startPfad();
  }
  function inKarten(){ return /\/karten\//.test(location.pathname.replace(/\\/g,'/')); }
  function startPfad(){ return inKarten() ? '../index.html' : 'index.html'; }
  function pfad(p){ return inKarten() ? '../' + p : p; }

  /* ---------- Menü ---------- */
  function menu(aktuell){
    var b = $('#burger'), m = $('#menu'); if (!b || !m) return;
    function bauen(){
      var L = laden(), html = '<h3>Geheim ist geheim? – UV 9.4</h3>';
      html += '<a href="' + pfad('index.html') + '"' + (aktuell === 'start' ? ' class="cur"' : '') + '><span class="n">⌂</span>Start</a>';
      (window.DATEN ? DATEN.KARTEN : []).forEach(function(k){
        var st = status(k.n);
        html += '<a href="' + pfad('karten/karte.html?n=' + k.n) + '"' + (aktuell === k.n ? ' class="cur"' : '') + '><span class="n ' + st + '">' + k.n + '</span>' + esc(k.titel) + '</a>';
      });
      html += '<div class="sep"></div>';
      html += '<a href="' + pfad('karten/conceptmap.html') + '"' + (aktuell === 'cm' ? ' class="cur"' : '') + '><span class="n">✱</span>Meine Concept Map</a>';
      var skw = String(aktuell).indexOf('sk') === 0 ? String(aktuell).slice(2) || 'regeln' : (typeof aktuell === 'number' ? String(aktuell) : '');
      html += '<div class="sk-menu' + (String(aktuell).indexOf('sk') === 0 ? ' cur' : '') + '"><span class="n">◆</span><label for="skmenu">Strategiekarten</label>' +
        '<select id="skmenu"><option value="">auswählen …</option>' + (window.DATEN ? DATEN.KARTEN : []).map(function(k){ return '<option value="' + k.n + '"' + (skw === String(k.n) && String(aktuell).indexOf('sk') === 0 ? ' selected' : '') + '>' + k.n + ': ' + esc(k.titel) + '</option>'; }).join('') +
        '<option value="regeln"' + (aktuell === 'sk' ? ' selected' : '') + '>◆ Meine Wenn-dann-Regeln</option></select></div>';
      html += '<a href="' + pfad('karten/lernplan.html') + '"' + (aktuell === 'lp' ? ' class="cur"' : '') + '><span class="n">≡</span>Lernplan</a>';
      html += '<a href="' + pfad('karten/abschluss.html') + '"' + (aktuell === 'ab' ? ' class="cur"' : '') + '><span class="n">★</span>Abschluss der Reihe</a>';
      html += '<div class="sep"></div>';
      html += '<div class="info">Lernstand' + (L.name ? ' von <b>' + esc(L.name) + '</b>' : '') + ' – nur auf diesem Gerät</div>';
      html += '<button class="lnk" data-a="exp"><span class="n">↓</span>Lernstand speichern (Datei)</button>';
      html += '<button class="lnk" data-a="imp"><span class="n">↑</span>Lernstand laden</button>';
      html += '<button class="lnk" data-a="ab"><span class="n">⏻</span>Sichern &amp; abmelden</button>';
      html += '<a href="' + pfad('datenschutz.html') + '"><span class="n">i</span>Datenschutz</a>';
      m.innerHTML = html;
      var sel = $('#skmenu', m); if (sel) sel.onchange = function(){ if (sel.value) location.href = pfad('karten/strategiekarte.html?n=' + sel.value); };
      $all('button[data-a]', m).forEach(function(x){ x.onclick = function(){ var a = x.getAttribute('data-a'); zu(); if (a === 'exp') exportieren(); if (a === 'imp') importieren(); if (a === 'ab') abmelden(); }; });
    }
    function zu(){ m.classList.remove('open'); b.classList.remove('open'); b.setAttribute('aria-expanded','false'); }
    b.onclick = function(e){ e.stopPropagation(); if (m.classList.contains('open')) zu(); else { bauen(); m.classList.add('open'); b.classList.add('open'); b.setAttribute('aria-expanded','true'); } };
    document.addEventListener('click', function(e){ if (!m.contains(e.target)) zu(); });
  }


  /* ---------- Textfelder nutzen die Bildschirmhöhe ----------
     Freitextfelder (Klasse »fill«) wachsen beim Schreiben mit. Bleibt unter den Aufgaben eines Schritts Platz frei,
     wird er gleichmäßig auf die Textfelder verteilt. */
  function wachse(t){ if (t.scrollHeight > t.clientHeight) t.style.height = (t.offsetHeight + t.scrollHeight - t.clientHeight) + 'px'; }
  function fuelle(sc){
    if (!sc) return;
    var tas = $all('textarea.fill', sc); if (!tas.length) return;
    tas.forEach(function(t){ t.style.height = 'auto'; var basis = t.offsetHeight; t.style.height = basis + 'px'; wachse(t); });
    var last = sc.lastElementChild, pb = parseFloat(getComputedStyle(sc).paddingBottom) || 0;
    var unten = last ? last.offsetTop + last.offsetHeight + parseFloat(getComputedStyle(last).marginBottom || 0) : 0;
    var frei = sc.clientHeight - unten - pb - 4;
    if (frei > 10){ var je = Math.floor(frei / tas.length); tas.forEach(function(t){ t.style.height = (t.offsetHeight + je) + 'px'; }); }
  }
  function fuelleSpaeter(sc){
    requestAnimationFrame(function(){ fuelle(sc); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function(){ fuelle(sc); });
  }
  document.addEventListener('input', function(e){ var t = e.target; if (t && t.tagName === 'TEXTAREA' && t.classList.contains('fill')) wachse(t); });

  /* ---------- Dialog ---------- */
  function dialog(html, opt){
    opt = opt || {};
    var ov = h('div', {class:'ov'}), d = h('div', {class:'dlg' + (opt.wide ? ' wide' : '') + (opt.editor ? ' editor' : '')}, '<button class="btn ghost close">Schließen ✕</button>' + html);
    ov.appendChild(d); ($('#stage') || document.body).appendChild(ov);
    var offen = true;
    function zu(){ if (!offen) return; offen = false; ov.remove(); if (opt.zu) opt.zu(); }
    $('.close', d).onclick = zu;
    ov.addEventListener('click', function(e){ if (e.target === ov) zu(); });
    return { el:d, zu:zu };
  }

  document.addEventListener('DOMContentLoaded', scale);
  if (document.getElementById('stage')) scale();
  return { fuelle:fuelle, fuelleSpaeter:fuelleSpaeter, skala:function(){ return SKALA; }, esc:esc, $:$, $all:$all, h:h, param:param, scale:scale, sha256:sha256, norm:norm, pruefe:pruefe,
    laden:laden, speichern:speichern, sofort:sofort, karte:karte, status:status, exportieren:exportieren,
    importieren:importieren, abmelden:abmelden, neu:neu, menu:menu, dialog:dialog, pfad:pfad, heute:heute };
})();
