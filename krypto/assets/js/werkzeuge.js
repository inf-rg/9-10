/* Werkzeuge der Lernkarten: Skytale-Raster, Alphabet, Caesar-Scheibe, Häufigkeitsanalyse, Werkstatt (Karte 6)
   mit Ersetzungstabelle, Strategieregeln, Schloss-Simulation, RSA-Rechner, Metadaten, Passwortrechner.
   Lizenz: CC BY-NC-SA 4.0, Carsten Reinhardt, Rhein-Gymnasium Köln. */
var WERKZEUGE = (function(){
  'use strict';
  var esc = KR.esc, h = KR.h, $ = KR.$, $all = KR.$all;
  var ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  var DE = {A:6.51,B:1.89,C:3.06,D:5.08,E:17.40,F:1.66,G:3.01,H:4.76,I:7.55,J:0.27,K:1.21,L:3.44,M:2.53,N:9.78,O:2.51,P:0.79,Q:0.02,R:7.00,S:7.27,T:6.15,U:4.35,V:0.67,W:1.89,X:0.03,Y:0.04,Z:1.13};

  function nurBuchstaben(t){ return String(t).toUpperCase().replace(/[^A-Z]/g, ''); }
  function schiebe(t, k){ return String(t).toUpperCase().replace(/[A-Z]/g, function(c){ return ABC[(ABC.indexOf(c) + k + 26) % 26]; }); }
  function kopf(el, titel){ el.appendChild(h('div', {style:'font-weight:900;color:var(--deep);margin-bottom:6px'}, '🔧 ' + esc(titel))); }

  /* ---------- Skytale-Raster ---------- */
  function skytale(el, b){
    kopf(el, 'Skytale-Raster');
    var text = nurBuchstaben(b.text), w = h('div');
    w.innerHTML = '<div class="row"><b>Stabdicke n =</b><input type="range" min="2" max="14" value="2" style="flex:1;height:36px"><b class="nv" style="width:34px;font-size:20px">2</b></div><div class="gr" style="overflow:auto;margin-top:6px"></div><div class="rd" style="margin-top:6px"></div>';
    el.appendChild(w);
    var r = $('input', w);
    function bauen(){
      var n = +r.value; $('.nv', w).textContent = n;
      var cols = Math.ceil(text.length / n), rest = text.length % n;
      var t = '<table style="border-collapse:collapse;font:800 17px Consolas,monospace">';
      var zeilen = [];
      for (var z = 0; z < n; z++){
        t += '<tr>'; var zeile = '';
        for (var s = 0; s < cols; s++){
          var i = s * n + z, c = i < text.length ? text[i] : '';
          zeile += c;
          t += '<td style="width:24px;height:26px;text-align:center;border:1px solid #b9c8d8;' + (c ? 'background:#fff' : 'background:#fde8e6') + '">' + c + '</td>';
        }
        t += '</tr>'; zeilen.push(zeile);
      }
      $('.gr', w).innerHTML = t + '</table>';
      $('.rd', w).innerHTML = '<span class="small">Zeilenweise gelesen:</span> <span class="mono" style="font-weight:800;letter-spacing:1px">' + esc(zeilen.join(' | ')) + '</span>' +
        (rest ? '<div class="small" style="color:var(--red)">Die letzte Spalte ist nicht voll: ' + text.length + ' Buchstaben lassen sich nicht in Spalten zu je ' + n + ' aufteilen.</div>' : '');
    }
    r.oninput = bauen; bauen();
  }

  /* ---------- Alphabet mit Nummern ---------- */
  function alphabet(el){
    kopf(el, 'Alphabet mit Nummern');
    var t = '<table class="t" style="font-size:13px;text-align:center"><tr>';
    for (var i = 0; i < 26; i++) t += '<th style="text-align:center;padding:3px">' + ABC[i] + '</th>';
    t += '</tr><tr>';
    for (i = 0; i < 26; i++) t += '<td style="text-align:center;padding:3px">' + (i + 1) + '</td>';
    el.appendChild(h('div', null, t + '</tr></table>'));
  }

  /* ---------- Caesar-Scheibe ---------- */
  function caesar(el, b){
    kopf(el, b.richtung === 'ver' ? 'Caesar-Scheibe: verschlüsseln' : 'Caesar-Scheibe: entschlüsseln');
    var w = h('div'), probiert = {};
    w.innerHTML = (b.eingabe ? '<div class="row" style="margin-bottom:6px"><b>Eingabe:</b><input type="text" class="mono ein" style="flex:1"></div>' : '') +
      '<div class="row"><b>Verschiebung k =</b><button class="btn ghost m">−</button><input type="range" min="0" max="25" value="0" style="flex:1;height:36px"><button class="btn ghost p">+</button><b class="kv" style="width:34px;font-size:20px">0</b></div>' +
      '<div class="st" style="margin:6px 0;overflow:auto"></div><pre class="geheim aus" style="background:#1e4d2b;color:#d9ffe1"></pre>' + (b.zaehlen ? '<div class="small zl"></div>' : '');
    el.appendChild(w);
    var r = $('input[type=range]', w), ein = $('.ein', w);
    if (ein) ein.value = b.text || '';
    function bauen(){
      var k = +r.value; $('.kv', w).textContent = k; probiert[k] = true;
      var oben = '', unten = '';
      for (var i = 0; i < 26; i++){ oben += '<td>' + ABC[i] + '</td>'; unten += '<td>' + ABC[(i + k) % 26] + '</td>'; }
      $('.st', w).innerHTML = '<table class="t mono" style="font-size:13.5px;text-align:center;width:auto"><tr><th>Klar</th>' + oben + '</tr><tr><th>Geheim</th>' + unten + '</tr></table>';
      var t = ein ? ein.value : b.text;
      $('.aus', w).textContent = b.richtung === 'ver' ? schiebe(t, k) : schiebe(t, -k);
      var zl = $('.zl', w); if (zl) zl.textContent = 'Schon ausprobierte Verschiebungen: ' + Object.keys(probiert).length;
    }
    r.oninput = bauen; if (ein) ein.oninput = bauen;
    $('.m', w).onclick = function(){ r.value = (+r.value + 25) % 26; bauen(); };
    $('.p', w).onclick = function(){ r.value = (+r.value + 1) % 26; bauen(); };
    bauen();
  }

  /* ---------- Häufigkeitsanalyse ---------- */
  function zaehle(text){ var z = {}, n = 0; ABC.split('').forEach(function(c){ z[c] = 0; }); nurBuchstaben(text).split('').forEach(function(c){ z[c]++; n++; }); return {z:z, n:n}; }
  function haeufigkeit(el, b){
    kopf(el, 'Häufigkeitsanalyse');
    var w = h('div'); el.appendChild(w);
    w.innerHTML = '<button class="btn deep go">Buchstaben zählen lassen</button><div class="ch" style="display:none"></div>';
    var go = $('.go', w);
    go.onclick = function(){ go.style.display = 'none'; var ch = $('.ch', w); ch.style.display = 'block'; diagramm(ch, b.text); };
  }
  function diagramm(ch, text){
    var Z = zaehle(text), max = 0;
    ABC.split('').forEach(function(c){ max = Math.max(max, Z.z[c] / Z.n * 100); });
    max = Math.max(max, 18);
    ch.innerHTML = '<svg viewBox="0 0 910 230" style="width:100%;height:auto;display:block"></svg>' +
      '<div class="row"><b>Deutsche Häufigkeiten verschieben:</b><input type="range" min="0" max="25" value="0" style="flex:1;height:36px"><span class="sv" style="font-weight:900;min-width:180px"></span></div>' +
      '<p class="small" style="margin:2px 0 0">Blaue Balken: Anteil im Geheimtext. Graue Umrisse: so häufig sind die Buchstaben im Deutschen. Verschiebe die Umrisse, bis sie zu den Balken passen.</p>';
    var svg = $('svg', ch), r = $('input', ch);
    function bauen(){
      var s = +r.value, g = '', bw = 30, x0 = 22;
      for (var i = 0; i < 26; i++){
        var c = ABC[i], x = x0 + i * 34, v = Z.z[c] / Z.n * 100, hh = v / max * 180;
        g += '<rect x="' + x + '" y="' + (196 - hh) + '" width="' + bw + '" height="' + hh + '" fill="#7fc4ea"/>';
        var de = ABC[(i - s + 26) % 26], dv = DE[de] / max * 180;
        g += '<rect x="' + (x + 2) + '" y="' + (196 - dv) + '" width="' + (bw - 4) + '" height="' + dv + '" fill="none" stroke="#5b6f86" stroke-width="2" stroke-dasharray="4 3"/>';
        g += '<text x="' + (x + bw / 2) + '" y="214" text-anchor="middle" font-family="Consolas,monospace" font-weight="800" font-size="15" fill="#12355b">' + c + '</text>';
        g += '<text x="' + (x + bw / 2) + '" y="228" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="700" font-size="11" fill="#5b6f86">' + de.toLowerCase() + '</text>';
        if (Z.z[c]) g += '<text x="' + (x + bw / 2) + '" y="' + (192 - hh) + '" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="800" font-size="11" fill="#12355b">' + Z.z[c] + '</text>';
      }
      svg.innerHTML = g;
      $('.sv', ch).textContent = 'Das deutsche e liegt jetzt unter ' + ABC[(4 + s) % 26] + '.';
    }
    r.oninput = bauen; bauen();
  }

  /* ---------- Ersetzungstabelle (Buchstabenvertauschung) ---------- */
  function ersetzung(el, text, S, key){
    var map = S.antworten[key] || {}, Z = zaehle(text);
    var vork = ABC.split('').filter(function(c){ return Z.z[c]; }).sort(function(a, b){ return Z.z[b] - Z.z[a]; });
    var w = h('div');
    w.innerHTML = '<p class="small" style="margin:0 0 4px">Trage unter jeden Geheimbuchstaben deine Vermutung für den Klartextbuchstaben ein. Sortiert nach Häufigkeit (Zahl = Anzahl).</p>' +
      '<div style="display:flex;flex-wrap:wrap;gap:4px">' + vork.map(function(c){ return '<label style="display:flex;flex-direction:column;align-items:center;width:42px;font:800 15px Consolas,monospace;color:var(--deep)">' + c + '<small>' + Z.z[c] + '</small><input data-c="' + c + '" maxlength="1" style="width:38px;text-align:center;padding:4px 0;font:800 16px Consolas,monospace;text-transform:lowercase" value="' + esc(map[c] || '') + '"></label>'; }).join('') + '</div>' +
      '<pre class="geheim vs" style="background:#fff;color:#14233a;border:2px solid #b9c8d8;font-size:15px"></pre><button class="btn ghost lz">Tabelle leeren</button>';
    el.appendChild(w);
    function zeig(){
      var out = String(text).toUpperCase().replace(/[A-Z]/g, function(c){ return map[c] ? map[c].toLowerCase() : '·'; });
      $('.vs', w).innerHTML = '';
      $('.vs', w).textContent = out;
    }
    $all('input[data-c]', w).forEach(function(i){ i.oninput = function(){ var v = i.value.replace(/[^a-zA-ZäöüÄÖÜ]/g, '').slice(0, 1); i.value = v; if (v) map[i.getAttribute('data-c')] = v.toUpperCase(); else delete map[i.getAttribute('data-c')]; S.antworten[key] = map; KR.speichern(); zeig(); }; });
    $('.lz', w).onclick = function(){ if (!confirm('Alle Einträge der Ersetzungstabelle löschen?')) return; map = {}; S.antworten[key] = map; KR.speichern(); $all('input[data-c]', w).forEach(function(i){ i.value = ''; }); zeig(); };
    zeig();
  }

  /* ---------- Werkstatt (Karte 6): vier Texte, frei wählbare Werkzeuge ---------- */
  function werkstatt(el, b, S, ctx){
    kopf(el, 'Werkstatt: Geheimtexte knacken');
    var aktiv = S.antworten['k6.aktiv'] || 1;
    var w = h('div'); el.appendChild(w);
    var TOOLS = [['sky','Skytale-Raster'],['cae','Caesar-Scheibe'],['hae','Häufigkeit'],['ers','Ersetzungstabelle']];
    function bauen(){
      var T = b.texte[aktiv - 1];
      var wahl = S.antworten['k6.tool' + T.nr] || '';
      w.innerHTML = '<div class="chips tabs" style="margin-bottom:8px">' + b.texte.map(function(t){ var ok = S.geprueft[t.id] && S.geprueft[t.id].ok; return '<button class="chip' + (t.nr === aktiv ? ' on' : '') + (ok ? ' ok' : '') + '" data-t="' + t.nr + '">Text ' + t.nr + (ok ? ' ✔' : '') + '</button>'; }).join('') + '</div>' +
        '<pre class="geheim" style="font-size:15px;max-height:120px;overflow:auto"></pre>' +
        '<div class="row" style="margin:6px 0"><b>Werkzeug:</b><div class="chips tl">' + TOOLS.map(function(x){ return '<button class="chip' + (wahl === x[0] ? ' on' : '') + '" data-w="' + x[0] + '">' + x[1] + '</button>'; }).join('') + '</div></div>' +
        '<div class="ws"></div><div class="ck"></div>';
      $('pre', w).textContent = T.text;
      var ws = $('.ws', w);
      if (wahl === 'sky') skytale(ws, {text:T.text});
      if (wahl === 'cae') caesar(ws, {text:T.text.length > 160 ? T.text.slice(0, 160) + ' …' : T.text, richtung:'ent', zaehlen:true});
      if (wahl === 'hae') haeufigkeit(ws, {text:T.text});
      if (wahl === 'ers') ersetzung(ws, T.text, S, 'k6.ers' + T.nr);
      $('.ck', w).appendChild(AUFGABEN.block({t:'check', id:T.id, q:'Text ' + T.nr + ' – ' + T.q, mono:true, hash:T.hash}, S, {karte:6, nr:0}));
      $('.tabs', w).onclick = function(e){ var x = e.target.closest('button'); if (!x) return; aktiv = +x.getAttribute('data-t'); S.antworten['k6.aktiv'] = aktiv; KR.speichern(); bauen(); };
      $('.tl', w).onclick = function(e){ var x = e.target.closest('button'); if (!x) return; var v = x.getAttribute('data-w'); S.antworten['k6.tool' + T.nr] = v;
        var log = S.antworten['k6.toolwechsel'] || []; log.push({text:T.nr, werkzeug:v, zeit:new Date().toISOString()}); S.antworten['k6.toolwechsel'] = log; KR.speichern(); bauen(); };
    }
    bauen();
  }

  /* ---------- Strategieregeln (Karte 6) → Strategiekarte ---------- */
  var REGELN = [['laenge','Länge untersuchen'],['probieren','Alle Schlüssel ausprobieren'],['haeufigkeit','Buchstaben zählen'],['muster','Musterwörter suchen']];
  function strategieregeln(el){
    var L = KR.laden();
    kopf(el, 'Meine Strategiekarte: Wenn-dann-Regeln');
    var t = '<p class="small" style="margin:0 0 6px">Formuliere für jede Strategie, wann sie passt und wann nicht. Du findest sie später im Menü unter »Strategiekarten« → »Meine Wenn-dann-Regeln«.</p><table class="t"><tr><th style="width:180px">Strategie</th><th>Passt, wenn …</th><th>Passt nicht, wenn …</th></tr>';
    REGELN.forEach(function(r){ var v = L.strategiekarte[r[0]] || {}; t += '<tr><td><b>' + esc(r[1]) + '</b></td><td><textarea data-s="' + r[0] + '" data-f="passt" rows="2">' + esc(v.passt || '') + '</textarea></td><td><textarea data-s="' + r[0] + '" data-f="nicht" rows="2">' + esc(v.nicht || '') + '</textarea></td></tr>'; });
    el.appendChild(h('div', null, t + '</table>'));
    if (window.EDITOR) EDITOR.zellen(el, 'Strategiekarte');
    $all('textarea', el).forEach(function(x){ x.oninput = function(){ var s = x.getAttribute('data-s'); L.strategiekarte[s] = L.strategiekarte[s] || {}; L.strategiekarte[s][x.getAttribute('data-f')] = x.value; KR.speichern(); }; });
  }

  /* ---------- Schloss-Simulation (Karte 7) ---------- */
  function schloss(el, b, S){
    kopf(el, 'Simulation: Box mit zwei Vorhängeschlössern');
    var w = h('div'); el.appendChild(w);
    var Z;
    function neu(){ Z = { ort:'A', schloss:{A:false, B:false}, zettel:true, gelesen:false, ziel:false, transporte:0, log:[] }; }
    neu();
    var NAME = {A:'Alina', B:'Ben'};
    function aktionen(){
      if (Z.gelesen || Z.ziel) return [];
      var p = Z.ort, a = [];
      if (!Z.schloss[p]) a.push(['an', NAME[p] + ' hängt das eigene Schloss an']);
      else a.push(['ab', NAME[p] + ' nimmt das eigene Schloss ab']);
      if (!Z.schloss.A && !Z.schloss.B && p === 'B') a.push(['lesen', 'Ben öffnet die Box und liest den Zettel']);
      a.push(['send', NAME[p] + ' gibt die Box dem Boten → zu ' + NAME[p === 'A' ? 'B' : 'A']]);
      return a;
    }
    function tu(id){
      var p = Z.ort;
      if (id === 'an'){ Z.schloss[p] = true; Z.log.push(NAME[p] + ' hängt ihr/sein Schloss an.'); }
      if (id === 'ab'){ Z.schloss[p] = false; Z.log.push(NAME[p] + ' nimmt ihr/sein Schloss ab.'); }
      if (id === 'lesen'){ Z.ziel = true; Z.log.push('Ben öffnet die Box und liest den Zettel. Geschafft!'); }
      if (id === 'send'){
        var nach = p === 'A' ? 'B' : 'A'; Z.transporte++;
        var s = (Z.schloss.A ? 'A' : '') + (Z.schloss.B ? 'B' : '');
        Z.log.push('Bote trägt die Box von ' + NAME[p] + ' zu ' + NAME[nach] + ' (Schlösser: ' + (s ? s.split('').map(function(x){ return NAME[x]; }).join(' + ') : 'keins') + ').');
        if (!Z.schloss.A && !Z.schloss.B && Z.zettel){ Z.gelesen = true; Z.log.push('Die Box war offen: Der Bote hat den Zettel gelesen!'); }
        Z.ort = nach;
      }
      if (Z.ziel){
        var g = S.geprueft[b.id] || {ok:false, versuche:0}; g.versuche++; if (!g.ok){ g.ok = true; g.zeit = new Date().toISOString(); } S.geprueft[b.id] = g;
        S.antworten[b.id + '.transporte'] = Z.transporte; S.antworten[b.id + '.protokoll'] = Z.log.slice(); KR.speichern();
      } else if (Z.gelesen){ var g2 = S.geprueft[b.id] || {ok:false, versuche:0}; g2.versuche++; S.geprueft[b.id] = g2; KR.speichern(); }
      bauen();
    }
    function bild(){
      var lock = function(who, x){ var c = who === 'A' ? '#f58220' : '#2f9e55'; return '<g transform="translate(' + x + ',62)"><path d="M-9 0v-8a9 9 0 0 1 18 0v8" fill="none" stroke="' + c + '" stroke-width="4"/><rect x="-13" y="0" width="26" height="20" rx="4" fill="' + c + '"/><text x="0" y="15" text-anchor="middle" font-size="12" font-weight="900" fill="#fff">' + who + '</text></g>'; };
      var bx = {A:120, B:620}[Z.ort] || 370;
      var s = '<svg viewBox="0 0 740 130" style="width:100%;height:auto">' +
        '<text x="60" y="20" font-weight="900" fill="#f58220">Alina 🔑A</text><text x="600" y="20" font-weight="900" fill="#2f9e55">Ben 🔑B</text><text x="330" y="20" font-weight="900" fill="#5b6f86">Bote</text>' +
        '<line x1="200" y1="96" x2="540" y2="96" stroke="#b9c8d8" stroke-width="3" stroke-dasharray="8 6"/>' +
        '<g transform="translate(' + bx + ',0)"><rect x="-55" y="66" width="110" height="52" rx="6" fill="#c8a068" stroke="#7a5a2a" stroke-width="3"/>' +
        (Z.zettel ? '<rect x="-14" y="80" width="28" height="22" fill="#fff" stroke="#999"/>' : '') + (Z.schloss.A ? lock('A', -24) : '') + (Z.schloss.B ? lock('B', 24) : '') + '</g></svg>';
      return s;
    }
    function bauen(){
      var a = aktionen();
      w.innerHTML = bild() +
        '<div class="chips" style="margin:6px 0">' + a.map(function(x){ return '<button class="chip" data-a="' + x[0] + '">' + esc(x[1]) + '</button>'; }).join('') + '</div>' +
        (Z.gelesen ? '<div class="fb no">Der Bote konnte den Zettel lesen. Überlegt, wann die Box offen unterwegs war, und versucht es noch einmal.</div>' : '') +
        (Z.ziel ? '<div class="fb ok">✔ Geschafft! Der Zettel ist angekommen, ohne dass ein Schlüssel verschickt wurde. Transporte: ' + Z.transporte + '</div>' : '') +
        '<ol class="small" style="margin:6px 0;padding-left:22px">' + Z.log.map(function(x){ return '<li>' + esc(x) + '</li>'; }).join('') + '</ol>' +
        '<button class="btn ghost neu">Neu beginnen</button>';
      $('.chips', w).onclick = function(e){ var x = e.target.closest('button'); if (x) tu(x.getAttribute('data-a')); };
      $('.neu', w).onclick = function(){ neu(); bauen(); };
    }
    bauen();
  }

  /* ---------- Metadaten (Karte 8) ---------- */
  function metadaten(el){
    var Z = [['Mo','07:12','Mama','Nachricht','Zuhause'],['Mo','22:47','Lena','14 Nachrichten','Zuhause'],['Di','16:30','Fahrschule Meyer','Anruf, 3 min','Stadtmitte'],['Mi','23:15','Lena','Anruf, 52 min','Zuhause'],['Do','10:05','Praxis Dr. Schulz','Anruf, 2 min','Schule'],['Fr','01:30','Lena','31 Nachrichten','Zuhause'],['Sa','14:00','Gruppe »Fußball U17«','Nachricht','Sportplatz'],['So','11:20','Lena','Anruf, 1 min','Zuhause'],['So','11:21','Tim','Anruf, 40 min','Zuhause']];
    var t = '<table class="t"><tr><th>Zeile</th><th>Tag</th><th>Uhrzeit</th><th>Kontakt</th><th>Art</th><th>Standort (ungefähr)</th></tr>';
    Z.forEach(function(z, i){ t += '<tr><td>' + (i + 1) + '</td>' + z.map(function(x){ return '<td>' + esc(x) + '</td>'; }).join('') + '</tr>'; });
    el.style.background = '#fff';
    el.appendChild(h('div', null, t + '</table>'));
  }

  /* ---------- Passwortrechner (Karte 8) ---------- */
  function zahl(s){
    s = String(s || '').replace(/\s/g, '').replace(/×|x|\*|·/g, '·');
    var m = /^([\d.,]+)·?10\^?(\d+)$/.exec(s);
    if (m) return parseFloat(m[1].replace(',', '.')) * Math.pow(10, +m[2]);
    m = /^([\d.,]+)e(\d+)$/i.exec(s); if (m) return parseFloat(m[1].replace(',', '.')) * Math.pow(10, +m[2]);
    if (/^\d{1,3}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, '');
    return parseFloat(s.replace(',', '.'));
  }
  function passwort(el, b, S){
    kopf(el, 'Rechnen: Wie lange dauert es höchstens?');
    var P = [['a','26 (Kleinbuchstaben)',26,6],['b','62 (Klein-, Großbuchstaben, Ziffern)',62,8],['c','62 (Klein-, Großbuchstaben, Ziffern)',62,12]];
    var d = S.antworten[b.id] || {};
    var t = '<p class="small" style="margin:0 0 6px">Anzahl = Zeichenvorrat<sup>Länge</sup>. Schreibweise z. B. 3,1·10^8 oder 308915776. Zeit = Anzahl : 10 000 000 000 Sekunden.</p><table class="t"><tr><th>Passwort</th><th>Zeichenvorrat</th><th>Länge</th><th>Anzahl der Möglichkeiten</th><th>Höchstens benötigte Zeit</th></tr>';
    P.forEach(function(p){ t += '<tr><td><b>(' + p[0] + ')</b></td><td>' + p[1] + '</td><td>' + p[3] + '</td><td><input type="text" data-p="' + p[0] + '" data-f="anz" value="' + esc((d[p[0]] || {}).anz || '') + '"><div class="small rs" data-r="' + p[0] + '"></div></td><td><input type="text" data-p="' + p[0] + '" data-f="zeit" value="' + esc((d[p[0]] || {}).zeit || '') + '" placeholder="z. B. 6 Stunden"></td></tr>'; });
    t += '</table><button class="btn deep pr">Anzahlen prüfen</button>';
    el.appendChild(h('div', null, t));
    $all('input', el).forEach(function(i){ i.oninput = function(){ var p = i.getAttribute('data-p'); d[p] = d[p] || {}; d[p][i.getAttribute('data-f')] = i.value; S.antworten[b.id] = d; KR.speichern(); }; });
    $('.pr', el).onclick = function(){
      P.forEach(function(p){
        var soll = Math.pow(p[2], p[3]), ist = zahl((d[p[0]] || {}).anz), ok = isFinite(ist) && Math.abs(ist - soll) / soll < 0.03;
        var r = $('[data-r="' + p[0] + '"]', el); r.style.color = ok ? 'var(--green)' : 'var(--red)'; r.textContent = ok ? '✔ stimmt' : (isFinite(ist) ? '✘ noch nicht' : 'Zahl nicht erkannt');
        d[p[0]] = d[p[0]] || {}; d[p[0]].ok = ok;
      });
      S.antworten[b.id] = d; KR.speichern();
    };
  }

  /* ---------- RSA-Rechner (Karte 7) ---------- */
  function rsa(el){
    kopf(el, 'RSA-Rechner');
    var w = h('div'); el.appendChild(w);
    w.innerHTML = '<div class="row" style="flex-wrap:wrap;gap:8px"><b>Zahl</b><input type="number" inputmode="numeric" min="0" max="32" value="2" class="rz" style="width:90px">' +
      '<b>hoch</b><div class="chips rk" style="margin:0"><button class="chip on" data-k="3">3 (öffentlich)</button><button class="chip" data-k="7">7 (privat)</button></div>' +
      '<b>Rest beim Teilen durch 33</b></div><div class="rr" style="margin-top:8px"></div>';
    var k = 3, z = $('.rz', w);
    function rechne(){
      var m = parseInt(z.value, 10), out = $('.rr', w);
      if (isNaN(m) || m < 0 || m > 32){ out.innerHTML = '<span class="small" style="color:var(--red)">Gib eine ganze Zahl von 0 bis 32 ein.</span>'; return; }
      var p = 1, i; for (i = 0; i < k; i++) p *= m;        /* höchstens 32^7 ≈ 3,4·10^10, exakt darstellbar */
      var q = Math.floor(p / 33), r = p - q * 33;
      var buch = r >= 1 && r <= 26 ? ' = Buchstabe <b>' + ABC[r - 1] + '</b>' : '';
      out.innerHTML = '<div class="mono" style="font-size:17px;line-height:1.7">' + m + '<sup>' + k + '</sup> = ' + p.toLocaleString('de-DE') + '<br>' +
        p.toLocaleString('de-DE') + ' : 33 = ' + q.toLocaleString('de-DE') + ' Rest <b style="font-size:20px">' + r + '</b></div>' +
        '<div style="margin-top:4px">Ergebnis: <b style="font-size:20px">' + r + '</b>' + buch + '</div>';
    }
    z.oninput = rechne;
    $('.rk', w).onclick = function(e){ var x = e.target.closest('button'); if (!x) return; k = +x.getAttribute('data-k'); $all('.rk .chip', w).forEach(function(c){ c.classList.toggle('on', c === x); }); rechne(); };
    rechne();
  }

  return { rsa:rsa, skytale:skytale, alphabet:alphabet, caesar:caesar, haeufigkeit:haeufigkeit, werkstatt:werkstatt,
    strategieregeln:strategieregeln, schloss:schloss, metadaten:metadaten, passwort:passwort, REGELN:REGELN };
})();
