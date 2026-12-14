/* Concept Map der Reihe: eine gemeinsame Karte über alle Stunden, in jeder Stunde ergänzt.
   Begriffe aus der Ablage antippen, ziehen, verbinden (Verbindungswort aus der Liste oder eigenes), löschen.
   Daten: Lernstand.conceptmap = { knoten:[{id,text,x,y,art,karte}], kanten:[{id,a,b,wort,karte}] }.
   Lizenz: CC BY-NC-SA 4.0, Carsten Reinhardt, Rhein-Gymnasium Köln. */
var CM = (function(){
  'use strict';
  var esc = KR.esc, h = KR.h, $ = KR.$, $all = KR.$all;

  function daten(){ var L = KR.laden(); if (!L.conceptmap) L.conceptmap = {knoten:[], kanten:[]}; return L.conceptmap; }
  function nid(){ return 'k' + Date.now().toString(36) + Math.floor(Math.random() * 1000); }
  function finde(D, text){ for (var i = 0; i < D.knoten.length; i++) if (D.knoten[i].art !== 'frage' && D.knoten[i].text === text) return D.knoten[i]; return null; }
  function alle(D, text){ return D.knoten.filter(function(k){ return k.art !== 'frage' && k.text === text; }); }
  function haken(D, text){ var n = alle(D, text).length; return n ? ' <span class="haken">' + new Array(n + 1).join('✔') + '</span>' : ''; }
  function grad(D, id){ return D.kanten.filter(function(k){ return k.a === id || k.b === id; }).length; }

  /* Stand einer Stunde: wie viele neue Begriffe liegen in der Map? (Verbindungen sind keine Voraussetzung) */
  function stand(n, neu){
    var D = daten(), ok = 0;
    neu.forEach(function(t){ if (alle(D, t).length) ok++; });
    return { ok:ok, gesamt:neu.length };
  }

  function mount(root, cfg){
    var D = daten();
    var W = 774, H = 648;
    if (cfg.zentrum && !finde(D, cfg.zentrum)) D.knoten.push({id:nid(), text:cfg.zentrum, x:W / 2, y:H / 2, art:'zentrum', karte:cfg.karte});
    var modus = null, wahl = null, erster = null, letzterTipp = {id:null, zeit:0};

    var wrap = h('div', {class:'cm'});
    wrap.innerHTML = '<div class="cm-area"><div class="cm-canvas"><div class="cm-ebene"><svg></svg></div></div><div class="cm-hint"></div><div class="cm-status"></div></div>' +
      '<div class="cm-side"><div class="hd">Begriffe <span class="small" style="font-weight:700">– antippen zum Einfügen, auch mehrfach</span></div><div class="list"></div>' +
      '<div class="cm-tools"><button class="btn" data-t="verb">↔ Verbinden</button><button class="btn" data-t="edit">Bearbeiten</button><button class="btn" data-t="del">Löschen</button><button class="btn ghost" data-t="eigen">+ Eigener Begriff</button><button class="btn ghost" data-t="text">+ Freier Text</button><button class="btn ghost" data-t="frage">+ Offene Frage</button></div></div>';
    root.appendChild(wrap);
    var area = $('.cm-area', wrap), canvas = $('.cm-canvas', area), ebene = $('.cm-ebene', area), svg = $('svg', area), list = $('.list', wrap);
    /* Die Leinwand hat immer 774 × 648 Punkte und wird in die verfügbare Fläche eingepasst –
       so sieht die Map auf iPad, Laptop und Smartphone gleich aus. */
    /* Die Fläche wächst mit dem Bildschirm: Die Koordinaten beziehen sich auf eine Grundfläche von 774 × 648 Punkten,
       deren Mitte immer in der Mitte bleibt. Ist der Platz breiter oder höher, kommt links/rechts bzw. oben/unten
       nutzbarer Rand dazu (OX, OY). Liegen Karten außerhalb, wird die Fläche so groß, dass alle sichtbar sind. */
    var F = 1, OX = 0, OY = 0;
    function einpassen(){
      var aw = area.clientWidth, ah = area.clientHeight - 30; if (!aw || ah <= 0) return;
      F = Math.max(0.75, Math.min(aw / W, ah / H));   // nie kleiner als 75 %, sonst ist die Schrift zu klein – dann wird gescrollt
      var halbW = Math.max(W / 2, aw / F / 2), halbH = Math.max(H / 2, ah / F / 2);
      D.knoten.forEach(function(k){ halbW = Math.max(halbW, Math.abs(k.x - W / 2) + breite(k.text) / 2 + 12); halbH = Math.max(halbH, Math.abs(k.y - H / 2) + hoehe(k.text) / 2 + 12); });
      OX = halbW - W / 2; OY = halbH - H / 2;
      canvas.style.width = (2 * halbW) + 'px'; canvas.style.height = (2 * halbH) + 'px';
      ebene.style.left = OX + 'px'; ebene.style.top = OY + 'px';
      canvas.style.transform = 'scale(' + F + ')';
      canvas.style.left = Math.max(0, (aw - 2 * halbW * F) / 2) + 'px';
      canvas.style.top = (26 + Math.max(0, (ah - 2 * halbH * F) / 2)) + 'px';
    }
    window.addEventListener('resize', einpassen); window.addEventListener('kartegroesse', einpassen);
    $('.cm-hint', area).textContent = cfg.frage || 'Ordne die Begriffe und verbinde sie.';

    function speichern(){ KR.speichern(); }
    function breite(t){ var l = Math.max.apply(null, String(t).split('\n').map(function(z){ return z.length; })); return Math.min(l * 8.5 + 30, 250); }
    function hoehe(text){ return String(text).split('\n').length * 19 + 24; }
    function freiePos(text){
      var bw = breite(text), bh = hoehe(text);
      for (var ring = 1; ring < 9; ring++){
        var schritte = 6 + ring * 4;
        for (var a = 0; a < schritte; a++){
          var w = a / schritte * 2 * Math.PI + ring * .7;
          var x = W / 2 + Math.cos(w) * ring * 105 * (1 + OX / W), y = H / 2 + Math.sin(w) * ring * 75;
          if (x - bw / 2 < 8 - OX || x + bw / 2 > W + OX - 8 || y - bh / 2 < 34 - OY || y + bh / 2 > H + OY - 40) continue;
          var frei = D.knoten.every(function(k){ return Math.abs(k.x - x) > (bw + breite(k.text)) / 2 + 14 || Math.abs(k.y - y) > (bh + hoehe(k.text)) / 2 + 36; });
          if (frei) return {x:x, y:y};
        }
      }
      return {x:W / 2 + (Math.random() - .5) * 400, y:H / 2 + (Math.random() - .5) * 400};
    }
    function neuerKnoten(text, art){
      var p = freiePos(text), k = {id:nid(), text:text, x:p.x, y:p.y, art:art, karte:cfg.karte};
      D.knoten.push(k); speichern(); zeichnen(); seite();
    }

    function seite(){
      var html = '';
      if (cfg.neu && cfg.neu.length){
        html += '<div class="small" style="margin:2px 0">Neu in dieser Stunde</div>';
        cfg.neu.forEach(function(t){ html += '<button class="item neu" data-t="' + esc(t) + '">' + esc(t) + haken(D, t) + '</button>'; });
      }
      var frueher = (cfg.begriffe || []).filter(function(b){ return !cfg.neu || cfg.neu.indexOf(b.text) < 0; });
      if (frueher.length){
        html += '<div class="small" style="margin:8px 0 2px">Begriffe aus früheren Stunden</div>';
        frueher.forEach(function(b){ html += '<button class="item" data-t="' + esc(b.text) + '">' + esc(b.text) + haken(D, b.text) + '</button>'; });
      }
      list.innerHTML = html;
    }
    list.onclick = function(e){
      var x = e.target.closest('button'); if (!x) return;
      // Begriffe dürfen mehrfach verwendet werden: jeder Tipp legt eine neue Karte in die Map
      neuerKnoten(x.getAttribute('data-t'), 'begriff');
    };

    $('.cm-tools', wrap).onclick = function(e){
      var x = e.target.closest('button'); if (!x) return; var t = x.getAttribute('data-t');
      if (t === 'verb'){ modus = modus === 'verb' ? null : 'verb'; erster = null; werkzeuge(); zeichnen(); }
      if (t === 'del') loeschen();
      if (t === 'eigen') eingabe('Eigener Begriff', 'z. B. Passwort, Messenger, Enigma …', function(v){ neuerKnoten(v, 'eigen'); });
      if (t === 'frage') eingabe('Offene Frage', 'Was möchtest du noch herausfinden?', function(v){ neuerKnoten(v, 'frage'); });
      if (t === 'text') eingabe('Freier Text', 'z. B. eine Erklärung, ein Beispiel oder eine Begründung …', function(v){ neuerKnoten(v, 'text'); }, true);
      if (t === 'edit') bearbeiten();
    };
    function werkzeuge(){
      $('[data-t=verb]', wrap).classList.toggle('on', modus === 'verb');
      $('.cm-hint', area).textContent = modus === 'verb' ? (erster ? 'Tippe jetzt den zweiten Begriff an.' : 'Verbinden: Tippe den ersten Begriff an.') : (cfg.frage || '');
    }
    function loeschen(){
      if (!wahl) { alert('Tippe zuerst einen Begriff an, den du löschen willst.'); return; }
      var k = D.knoten.filter(function(x){ return x.id === wahl; })[0];
      if (!k) return;
      if (k.art === 'zentrum'){ alert('Der Begriff in der Mitte bleibt.'); return; }
      D.knoten = D.knoten.filter(function(x){ return x.id !== wahl; });
      D.kanten = D.kanten.filter(function(x){ return x.a !== wahl && x.b !== wahl; });
      wahl = null; speichern(); zeichnen(); seite();
    }
    function eingabe(titel, ph, fertig, mehrzeilig, start, knopf){
      var feld = mehrzeilig ? '<textarea id="cmin" autocapitalize="off" autocomplete="off" rows="5" maxlength="300" placeholder="' + esc(ph) + '" style="width:100%"></textarea>'
                            : '<input type="text" id="cmin" autocapitalize="off" autocomplete="off" placeholder="' + esc(ph) + '" style="flex:1" maxlength="60">';
      var d = KR.dialog('<h2>' + esc(titel) + '</h2><div class="row"' + (mehrzeilig ? ' style="flex-direction:column;align-items:stretch"' : '') + '>' + feld +
        '<button class="btn or" id="cmok"' + (mehrzeilig ? ' style="align-self:flex-end"' : '') + '>' + (knopf || 'Hinzufügen') + '</button></div>');
      var i = $('#cmin', d.el); if (start) i.value = start; i.focus();
      function ok(){ var v = i.value.replace(/\s+$/, '').replace(/^\s+/, ''); if (v){ d.zu(); fertig(v); } }
      $('#cmok', d.el).onclick = ok; i.onkeydown = function(e){ if (e.key === 'Enter' && (!mehrzeilig || e.ctrlKey || e.metaKey)){ e.preventDefault(); ok(); } };
    }
    /* Freie Texte, eigene Begriffe und Fragen lassen sich ändern; Begriffe aus der Liste nicht */
    function bearbeiten(id){
      var k = knoten(id || wahl);
      if (!k){ alert('Tippe zuerst einen freien Text, einen eigenen Begriff oder eine Frage an.'); return; }
      if (k.art !== 'text' && k.art !== 'eigen' && k.art !== 'frage'){ alert('Begriffe aus der Liste und der Begriff in der Mitte lassen sich nicht umbenennen. Ergänze lieber einen freien Text.'); return; }
      var titel = {text:'Freien Text bearbeiten', eigen:'Eigenen Begriff bearbeiten', frage:'Frage bearbeiten'}[k.art];
      eingabe(titel, '', function(v){ k.text = v; speichern(); zeichnen(); seite(); }, k.art === 'text', k.text, 'Übernehmen');
    }
    function wortWahl(a, b, alt){
      var ka = knoten(a), kb = knoten(b);
      var d = KR.dialog('<h2>Verbindung</h2><p class="lead"><b>' + esc(ka.text) + '</b> … <b>' + esc(kb.text) + '</b></p><p class="small">Wähle ein Verbindungswort oder schreibe ein eigenes. Die Verbindung liest man in Pfeilrichtung.</p>' +
        '<div class="chips" id="ww">' + DATEN.WOERTER.map(function(w){ return '<button class="chip' + (alt && alt.wort === w ? ' on' : '') + '">' + esc(w) + '</button>'; }).join('') + '</div>' +
        '<div class="row" style="margin-top:10px"><input type="text" id="wwe" autocapitalize="off" autocomplete="off" placeholder="eigenes Verbindungswort" style="flex:1" maxlength="40"><button class="btn or" id="wwok">Übernehmen</button></div>' +
        (alt ? '<div class="row" style="margin-top:12px"><button class="btn ghost" id="wwdreh">Richtung umdrehen</button><button class="btn ghost" id="wwdel" style="color:var(--red)">Verbindung löschen</button></div>' : ''));
      function setze(w){
        if (alt){ alt.wort = w; }
        else D.kanten.push({id:nid(), a:a, b:b, wort:w, karte:cfg.karte});
        d.zu(); speichern(); zeichnen(); seite();
      }
      $('#ww', d.el).onclick = function(e){ var x = e.target.closest('button'); if (x) setze(x.textContent); };
      var e2 = $('#wwe', d.el); if (alt && DATEN.WOERTER.indexOf(alt.wort) < 0) e2.value = alt.wort;
      $('#wwok', d.el).onclick = function(){ var v = e2.value.trim(); if (v) setze(v); };
      if (alt){
        $('#wwdel', d.el).onclick = function(){ D.kanten = D.kanten.filter(function(k){ return k !== alt; }); d.zu(); speichern(); zeichnen(); seite(); };
        $('#wwdreh', d.el).onclick = function(){ var t = alt.a; alt.a = alt.b; alt.b = t; d.zu(); speichern(); zeichnen(); };
      }
    }
    function knoten(id){ for (var i = 0; i < D.knoten.length; i++) if (D.knoten[i].id === id) return D.knoten[i]; return null; }

    /* Zeichnen */
    function zeichnen(){
      $all('.cm-node', ebene).forEach(function(x){ x.remove(); });
      var neu = cfg.neu || [];
      D.knoten.forEach(function(k){
        var cls = 'cm-node' + (k.art === 'zentrum' ? ' zentrum' : '') + (k.art === 'eigen' ? ' eigen' : '') + (k.art === 'frage' ? ' frage' : '') + (k.art === 'text' ? ' text' : '') + ((k.art === 'begriff' && neu.indexOf(k.text) >= 0) || (k.art === 'eigen' && cfg.karte && k.karte === cfg.karte) ? ' neu' : '') + (wahl === k.id || erster === k.id ? ' sel' : '');
        var el = h('div', {class:cls, 'data-id':k.id}, (k.art === 'frage' ? '? ' : '') + esc(k.text));
        el.style.left = k.x + 'px'; el.style.top = k.y + 'px';
        ebene.appendChild(el); ziehbar(el, k);
      });
      kanten(); einpassen();
      var st = stand(cfg.karte, neu);
      $('.cm-status', area).innerHTML = neu.length ? 'Neue Begriffe verwendet: <b>' + st.ok + ' von ' + st.gesamt + '</b>' + (st.ok === st.gesamt ? ' ✔' : '') : 'Begriffe: ' + D.knoten.length + ' · Verbindungen: ' + D.kanten.length;
    }
    function rand(k, zx, zy){
      var el = $('[data-id="' + k.id + '"]', ebene), w = el ? el.offsetWidth / 2 + 4 : 50, hh = el ? el.offsetHeight / 2 + 4 : 16;
      var dx = zx - k.x, dy = zy - k.y; if (!dx && !dy) return {x:k.x, y:k.y};
      var s = Math.min(w / Math.abs(dx || 1e-9), hh / Math.abs(dy || 1e-9));
      return {x:k.x + dx * s, y:k.y + dy * s};
    }
    function kanten(){
      var g = '<defs><marker id="pf" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#12355b"/></marker></defs>';
      D.kanten.forEach(function(e){
        var a = knoten(e.a), b = knoten(e.b); if (!a || !b) return;
        var p = rand(a, b.x, b.y), q = rand(b, a.x, a.y), mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2, tw = e.wort.length * 7 + 14;
        g += '<line x1="' + p.x + '" y1="' + p.y + '" x2="' + q.x + '" y2="' + q.y + '" stroke="#12355b" stroke-width="2.2" marker-end="url(#pf)"/>';
        g += '<g data-e="' + e.id + '" style="cursor:pointer"><rect x="' + (mx - tw / 2) + '" y="' + (my - 11) + '" width="' + tw + '" height="22" rx="11" fill="#fff" stroke="#7fc4ea" stroke-width="2"/><text x="' + mx + '" y="' + (my + 5) + '" text-anchor="middle" font-family="Nunito,sans-serif" font-weight="800" font-size="12.5" fill="#12355b">' + esc(e.wort) + '</text></g>';
      });
      svg.innerHTML = g;
      $all('[data-e]', svg).forEach(function(x){ x.addEventListener('click', function(ev){ ev.stopPropagation(); var e = D.kanten.filter(function(k){ return k.id === x.getAttribute('data-e'); })[0]; if (e) wortWahl(e.a, e.b, e); }); });
    }
    function ziehbar(el, k){
      var start = null, moved = false;
      el.addEventListener('pointerdown', function(e){ start = {x:e.clientX, y:e.clientY, kx:k.x, ky:k.y, s:skala()}; moved = false; el.setPointerCapture(e.pointerId); });
      el.addEventListener('pointermove', function(e){
        if (!start) return;
        var dx = (e.clientX - start.x) / start.s, dy = (e.clientY - start.y) / start.s;
        if (Math.abs(dx) + Math.abs(dy) > 4) moved = true;
        if (!moved) return;
        var rx = breite(k.text) / 2 + 12, ry = hoehe(k.text) / 2 + 12;
        k.x = Math.max(rx - OX, Math.min(W + OX - rx, start.kx + dx)); k.y = Math.max(ry - OY, Math.min(H + OY - ry, start.ky + dy));
        el.style.left = k.x + 'px'; el.style.top = k.y + 'px'; kanten();
      });
      el.addEventListener('pointerup', function(){
        if (!start) return; start = null;
        if (moved){ speichern(); einpassen(); return; }
        if (modus === 'verb'){
          if (!erster){ erster = k.id; werkzeuge(); zeichnen(); }
          else if (erster !== k.id){
            var a = erster; erster = null; modus = null; werkzeuge();
            var vorh = D.kanten.filter(function(x){ return (x.a === a && x.b === k.id) || (x.b === a && x.a === k.id); })[0];
            wortWahl(a, k.id, vorh); zeichnen();
          }
        } else {
          // Doppeltipp (zweimal dieselbe Karte innerhalb von 450 ms): bearbeiten
          var jetzt = Date.now();
          if (letzterTipp.id === k.id && jetzt - letzterTipp.zeit < 450 && (k.art === 'text' || k.art === 'eigen' || k.art === 'frage')){
            letzterTipp = {id:null, zeit:0}; wahl = k.id; zeichnen(); bearbeiten(k.id); return;
          }
          letzterTipp = {id:k.id, zeit:jetzt};
          wahl = wahl === k.id ? null : k.id; zeichnen();
        }
      });
    }
    function skala(){ return KR.skala() * F; }
    area.addEventListener('click', function(e){ if (e.target === area || e.target === canvas || e.target === ebene || e.target === svg){ wahl = null; if (!modus) zeichnen(); } });

    speichern(); seite(); zeichnen(); werkzeuge(); einpassen(); setTimeout(einpassen, 0);
  }

  /* Wurde die Concept Map in dieser Stunde bearbeitet (Karte gelegt oder Verbindung gezogen)? */
  function bearbeitet(n){
    var D = daten();
    return D.knoten.some(function(k){ return k.karte === n && k.art !== 'zentrum'; }) || D.kanten.some(function(e){ return e.karte === n; });
  }

  return { mount:mount, stand:stand, daten:daten, bearbeitet:bearbeitet };
})();
