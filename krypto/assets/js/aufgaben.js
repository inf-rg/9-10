/* Aufgabentypen der Lernkarten: info, geheim, text, check (Prüfen über Hash), zahl, wahl, zuord, tabelle, skala, tool.
   Antworten landen im Lernstand unter karten[n].antworten[id], Prüfergebnisse unter karten[n].geprueft[id].
   Lizenz: CC BY-NC-SA 4.0, Carsten Reinhardt, Rhein-Gymnasium Köln. */
var AUFGABEN = (function(){
  'use strict';
  var esc = KR.esc, h = KR.h, $ = KR.$, $all = KR.$all;

  function task(b, ctx){
    var t = h('div', {class:'task'});
    if (b.q) t.appendChild(h('div', {class:'q'}, (ctx.nr ? '<span class="nr">' + ctx.nr + '</span>' : '') + esc(b.q)));
    return t;
  }
  function hashes(b){ return [].concat(b.hash || []); }
  function treffer(id, wert, b){ return hashes(b).some(function(x){ return KR.pruefe(id, wert, x); }); }
  function merke(S, id, ok){
    var g = S.geprueft[id] || {ok:false, versuche:0};
    g.versuche++; if (ok && !g.ok){ g.ok = true; g.zeit = new Date().toISOString(); }
    S.geprueft[id] = g; KR.speichern(); return g;
  }
  function fb(el, cls, txt){ el.className = 'fb ' + cls; el.innerHTML = txt; }

  var R = {};
  R.info = function(b){ return h('div', {class:'box ' + (b.cls || '')}, b.html); };
  R.geheim = function(b){ var p = h('pre', {class:'geheim'}); p.textContent = b.text; if (b.code){ p.style.color = '#d7ecff'; p.style.fontSize = '15px'; p.style.letterSpacing = '0'; } return p; };

  /* Stilisierter Papierstreifen (Skytale) */
  R.streifen = function(b){
    var t = String(b.text), cw = 26, pad = 18, w = t.length * cw + 2 * pad, hh = 46, y0 = 10;
    var zz = function(x0, links){ var d = '', k; for (k = 0; k <= 6; k++){ var y = y0 + k * hh / 6, dx = (k % 2 ? 5 : 0); d += (k ? ' L' : 'M') + (links ? x0 + dx : x0 - dx) + ' ' + y; } return d; };
    var rand = zz(4, true).replace(/^M/, 'M') + ' L' + (w - 4) + ' ' + (y0 + hh) + ' ' + zz(w - 4, false).split(' L').reverse().join(' L').replace(/^M/, '') + ' Z';
    var pfad = 'M4 ' + y0 + ' L' + (w - 4) + ' ' + y0 + ' L' + (w - 9) + ' ' + (y0 + hh / 6) + ' L' + (w - 4) + ' ' + (y0 + hh / 3) + ' L' + (w - 9) + ' ' + (y0 + hh / 2) + ' L' + (w - 4) + ' ' + (y0 + 2 * hh / 3) + ' L' + (w - 9) + ' ' + (y0 + 5 * hh / 6) + ' L' + (w - 4) + ' ' + (y0 + hh) +
      ' L4 ' + (y0 + hh) + ' L9 ' + (y0 + 5 * hh / 6) + ' L4 ' + (y0 + 2 * hh / 3) + ' L9 ' + (y0 + hh / 2) + ' L4 ' + (y0 + hh / 3) + ' L9 ' + (y0 + hh / 6) + ' Z';
    var g = '';
    for (var i = 0; i < t.length; i++){
      var x = pad + i * cw + cw / 2, rot = ((i * 37) % 7 - 3) * 0.9;
      g += '<text x="' + x + '" y="' + (y0 + hh / 2 + 8) + '" transform="rotate(' + rot + ' ' + x + ' ' + (y0 + hh / 2) + ')">' + esc(t[i]) + '</text>';
    }
    var svg = '<svg class="streifen" viewBox="0 0 ' + w + ' ' + (hh + 2 * y0 + 6) + '" role="img" aria-label="Papierstreifen mit dem Text ' + esc(t) + '">' +
      '<g transform="rotate(-1.2 ' + w / 2 + ' ' + (y0 + hh / 2) + ')">' +
      '<path d="' + pfad + '" fill="#000" opacity=".12" transform="translate(3 4)"/>' +
      '<path d="' + pfad + '" fill="#f3e3bf" stroke="#c9ad78" stroke-width="1.2"/>' +
      '<path d="M12 ' + (y0 + 6) + ' L' + (w - 12) + ' ' + (y0 + 6) + '" stroke="#e2cc9c" stroke-width="1"/>' +
      '<path d="M12 ' + (y0 + hh - 6) + ' L' + (w - 12) + ' ' + (y0 + hh - 6) + '" stroke="#e2cc9c" stroke-width="1"/>' +
      '<g class="buchst">' + g + '</g></g></svg>';
    var el = h('div', {class:'streifen-box'}, svg + (b.unter ? '<div class="small" style="text-align:center">' + b.unter + '</div>' : ''));
    return el;
  };

  /* Ein- und ausklappbarer Teil »Überprüfe digital« */
  R.digital = function(b, S, ctx){
    var el = h('div', {class:'digital'});
    var inner = h('div', {class:'digital-inhalt'});
    var titel = esc(b.knopf || 'Überprüfe digital');
    var knopf = h('button', {class:'btn deep', 'aria-expanded':'false'});
    var gebaut = false;
    function zeige(offen){
      if (offen && !gebaut){
        gebaut = true;
        var nr = ctx.nr || 0;
        b.bloecke.forEach(function(x){
          var e = block(x, S, {karte:ctx.karte, nr:(x.t === 'info' || x.t === 'geheim' || x.t === 'tool' || x.t === 'streifen') ? 0 : ++nr, schrittStart:ctx.schrittStart});
          if (e) inner.appendChild(e);
        });
      }
      inner.style.display = offen ? '' : 'none';
      el.classList.toggle('offen', offen);
      knopf.setAttribute('aria-expanded', offen ? 'true' : 'false');
      knopf.innerHTML = '💻 ' + titel + (offen ? ' ▴' : ' ▾');
      if (offen && KR.fuelleSpaeter) KR.fuelleSpaeter(inner);
    }
    knopf.onclick = function(){ var o = !el.classList.contains('offen'); S.antworten[b.id] = o; KR.speichern(); zeige(o); };
    el.appendChild(knopf); el.appendChild(inner);
    zeige(false);   /* beim Aufrufen immer geschlossen */
    return el;
  };

  /* Handlungsanweisung als Struktogramm oder Programmablaufplan (Editor im eigenen Fenster) */
  R.diagramm = function(b, S, ctx){
    var t = task(b, ctx);
    if (window.DIAGRAMM) DIAGRAMM.block(t, b, S); else t.appendChild(h('div', null, 'Diagramm-Editor fehlt.'));
    return t;
  };

  R.text = function(b, S, ctx){
    var t = task(b, ctx), ta = h('textarea', {rows:b.rows || 3, class:'fill' + (b.mono ? ' mono' : '')});
    ta.value = S.antworten[b.id] || '';
    function tab(){ ta.classList.toggle('hat-tabelle', /^\s*\|.*\|\s*$/m.test(ta.value)); }
    ta.oninput = function(){ S.antworten[b.id] = ta.value; KR.speichern(); tab(); };
    tab();
    t.appendChild(ta);
    if (window.EDITOR){ var r = h('div', {class:'ed-zeile'}); r.appendChild(EDITOR.knopf(ta, b.q)); t.appendChild(r); }
    return t;
  };

  R.zahl = function(b, S, ctx){
    var t = task(b, ctx), r = h('div', {class:'row'});
    var i = h('input', {type:'number', inputmode:'decimal', style:'width:140px'});
    i.value = S.antworten[b.id] == null ? '' : S.antworten[b.id];
    i.oninput = function(){ S.antworten[b.id] = i.value; KR.speichern(); };
    r.appendChild(i); if (b.einheit) r.appendChild(h('b', null, esc(b.einheit)));
    t.appendChild(r); return t;
  };

  R.check = function(b, S, ctx){
    var t = task(b, ctx), r = h('div', {class:'row'});
    var i = h('input', {type:'text', autocomplete:'off', autocapitalize:'characters', spellcheck:'false', style:b.klein ? 'width:160px' : 'flex:1'});
    if (b.mono) i.className = 'mono';
    i.value = S.antworten[b.id] || '';
    var btn = h('button', {class:'btn deep'}, 'Prüfen'), f = h('div', {class:'fb'});
    r.appendChild(i); r.appendChild(btn); t.appendChild(r); t.appendChild(f);
    var g = S.geprueft[b.id];
    if (g && g.ok){ t.classList.add('ok'); fb(f, 'ok', '✔ ' + DATEN.T.ok); }
    i.oninput = function(){ S.antworten[b.id] = i.value; KR.speichern(); };
    i.onkeydown = function(e){ if (e.key === 'Enter') btn.click(); };
    btn.onclick = function(){
      var v = KR.norm(i.value); if (!v) return;
      var ok = treffer(b.id, v, b), g = merke(S, b.id, ok);
      if (ok){
        t.classList.add('ok');
        var extra = '';
        if (b.stoppuhr && ctx.schrittStart){
          var min = Math.max(1, Math.round((Date.now() - ctx.schrittStart) / 60000)), sch = S.antworten[b.stoppuhr];
          if (!S.antworten[b.id + '.minuten']) S.antworten[b.id + '.minuten'] = min;
          min = S.antworten[b.id + '.minuten'];
          extra = '<br>Gebraucht: etwa <b>' + min + ' min</b>' + (sch ? ' – geschätzt hattest du <b>' + esc(sch) + ' min</b>.' : '.') + ' Was sagt das über die Sicherheit von Caesar?';
          KR.speichern();
        }
        fb(f, 'ok', '✔ ' + DATEN.T.ok + extra);
      } else {
        t.classList.remove('ok');
        fb(f, g.versuche >= 2 && b.hint ? 'hint' : 'no', g.versuche >= 2 && b.hint ? esc(b.hint) : DATEN.T.no + (g.versuche >= 3 ? ' Tipp: Nutze die Hilfe unten.' : ''));
      }
    };
    return t;
  };

  R.wahl = function(b, S, ctx){
    var t = task(b, ctx), c = h('div', {class:'chips'}), f = h('div', {class:'fb'});
    var sel = [].concat(S.antworten[b.id] || []);
    function bauen(){
      c.innerHTML = b.opts.map(function(o){ return '<button class="chip' + (sel.indexOf(o[0]) >= 0 ? ' on' : '') + '" data-v="' + esc(o[0]) + '">' + esc(o[1]) + '</button>'; }).join('');
    }
    bauen(); t.appendChild(c);
    c.onclick = function(e){
      var x = e.target.closest('button'); if (!x) return; var v = x.getAttribute('data-v');
      if (b.multi){ var p = sel.indexOf(v); if (p >= 0) sel.splice(p, 1); else sel.push(v); }
      else sel = [v];
      S.antworten[b.id] = b.multi ? sel.slice() : sel[0]; KR.speichern(); bauen();
      if (b.frei) return;
      f.className = 'fb';
    };
    if (b.hash){
      var btn = h('button', {class:'btn deep', style:'margin-top:8px'}, 'Prüfen'); t.appendChild(btn); t.appendChild(f);
      var g = S.geprueft[b.id]; if (g && g.ok){ t.classList.add('ok'); fb(f, 'ok', '✔ ' + DATEN.T.ok); }
      btn.onclick = function(){
        if (!sel.length) return;
        var wert = b.opts.filter(function(o){ return sel.indexOf(o[0]) >= 0; }).map(function(o){ return o[0]; }).join('-');
        var ok = treffer(b.id, wert, b), gg = merke(S, b.id, ok);
        t.classList.toggle('ok', ok);
        fb(f, ok ? 'ok' : 'no', ok ? '✔ ' + DATEN.T.ok : DATEN.T.no + (b.multi ? ' Prüfe jede Auswahl einzeln.' : '') + (gg.versuche >= 3 ? ' Tipp: Nutze die Hilfe unten.' : ''));
      };
    }
    return t;
  };

  R.zuord = function(b, S, ctx){
    var t = task(b, ctx), paar = Object.assign({}, S.antworten[b.id] || {}), aktiv = null;
    var g = h('div', {class:'zgrid'});
    var L = h('div', {style:'display:flex;flex-direction:column;gap:6px'}), Rr = h('div', {style:'display:flex;flex-direction:column;gap:6px'});
    g.appendChild(L); g.appendChild(Rr); t.appendChild(g);
    var f = h('div', {class:'fb'}), btn = h('button', {class:'btn deep', style:'margin-top:10px'}, 'Prüfen');
    t.appendChild(btn); t.appendChild(f);
    var farbe = ['#fde2b3','#cdeccf','#cfe3f8','#ead4f5','#f8d0d0','#e0e0e0'];
    function idx(lid){ for (var i = 0; i < b.links.length; i++) if (b.links[i][0] === lid) return i; return -1; }
    function bauen(){
      L.innerHTML = b.links.map(function(l, i){ return '<button class="chip' + (aktiv === l[0] ? ' on' : '') + '" data-l="' + l[0] + '" style="text-align:left;' + (paar[l[0]] ? 'background:' + farbe[i] : '') + '">' + esc(l[1]) + '</button>'; }).join('');
      Rr.innerHTML = b.rechts.map(function(r){
        var von = null; Object.keys(paar).forEach(function(k){ if (paar[k] === r[0]) von = k; });
        return '<button class="chip" data-r="' + r[0] + '" style="text-align:left;border-radius:12px;font-weight:700;' + (von ? 'background:' + farbe[idx(von)] : '') + '">' + (von ? '<b>' + esc(b.links[idx(von)][1]) + ':</b> ' : '') + esc(r[1]) + '</button>';
      }).join('');
    }
    bauen();
    g.onclick = function(e){
      var x = e.target.closest('button'); if (!x) return;
      if (x.hasAttribute('data-l')){ aktiv = x.getAttribute('data-l'); bauen(); return; }
      if (x.hasAttribute('data-r') && aktiv){
        var r = x.getAttribute('data-r');
        Object.keys(paar).forEach(function(k){ if (paar[k] === r) delete paar[k]; });
        paar[aktiv] = r; aktiv = null; S.antworten[b.id] = paar; KR.speichern(); bauen(); f.className = 'fb';
      }
    };
    var gg = S.geprueft[b.id]; if (gg && gg.ok){ t.classList.add('ok'); fb(f, 'ok', '✔ ' + DATEN.T.ok); }
    btn.onclick = function(){
      var wert = b.links.map(function(l){ return l[0] + '=' + (paar[l[0]] || ''); }).join('-');
      var ok = treffer(b.id, wert, b); merke(S, b.id, ok); t.classList.toggle('ok', ok);
      fb(f, ok ? 'ok' : 'no', ok ? '✔ ' + DATEN.T.ok : DATEN.T.no);
    };
    return t;
  };

  R.tabelle = function(b, S, ctx){
    var t = task(b, ctx), daten = S.antworten[b.id] || [];
    var tb = '<table class="t"><tr>' + b.cols.map(function(c){ return '<th>' + esc(c) + '</th>'; }).join('') + '</tr>';
    b.zeilen.forEach(function(z, ri){
      tb += '<tr>';
      b.cols.forEach(function(c, ci){
        var frei = b.frei.indexOf(ci) >= 0, v = (daten[ri] && daten[ri][ci]) || '';
        if (!frei){ tb += '<td><b>' + esc(z[ci] || '') + '</b></td>'; return; }
        if (b.auswahl && b.auswahl[ci]) tb += '<td><select data-r="' + ri + '" data-c="' + ci + '">' + b.auswahl[ci].map(function(o){ return '<option' + (o === v ? ' selected' : '') + '>' + esc(o) + '</option>'; }).join('') + '</select></td>';
        else tb += '<td><textarea data-r="' + ri + '" data-c="' + ci + '" rows="1" style="min-height:34px">' + esc(v) + '</textarea></td>';
      });
      tb += '</tr>';
    });
    t.appendChild(h('div', null, tb + '</table>'));
    if (window.EDITOR) EDITOR.zellen(t, b.q);
    $all('[data-r]', t).forEach(function(x){
      var ev = x.tagName === 'SELECT' ? 'change' : 'input';
      x.addEventListener(ev, function(){
        var ri = +x.getAttribute('data-r'), ci = +x.getAttribute('data-c');
        var d = S.antworten[b.id] || []; while (d.length <= ri) d.push([]);
        d[ri][ci] = x.value; S.antworten[b.id] = d; KR.speichern();
      });
    });
    return t;
  };

  R.skala = function(b, S, ctx){
    var t = task(b, ctx), v = S.antworten[b.id] == null ? 50 : S.antworten[b.id];
    var w = h('div', null, '<div class="row" style="justify-content:space-between;font-weight:900;color:var(--deep)"><span>' + esc(b.links) + '</span><span>' + esc(b.rechts) + '</span></div><input type="range" min="0" max="100" step="5" style="width:100%;height:40px">');
    t.appendChild(w); var r = $('input', w); r.value = v;
    r.oninput = function(){ S.antworten[b.id] = +r.value; KR.speichern(); };
    return t;
  };

  R.tool = function(b, S, ctx){
    var el = h('div', {class:'task', style:'background:#f4f8fb'});
    if (window.WERKZEUGE && WERKZEUGE[b.tool]) WERKZEUGE[b.tool](el, b, S, ctx);
    else el.textContent = 'Werkzeug fehlt: ' + b.tool;
    return el;
  };

  function block(b, S, ctx){ var r = R[b.t]; return r ? r(b, S, ctx) : null; }

  /* Wie viele Prüfaufgaben einer Karte sind gelöst? (für Abschluss, Lernplan, Lehrkraft-Ansicht) */
  function pruefIds(K){
    var ids = [];
    function alle(bl){ var a = []; bl.forEach(function(b){ a.push(b); if (b.bloecke) a = a.concat(alle(b.bloecke)); }); return a; }
    K.schritte.forEach(function(s){ alle(s.bloecke).forEach(function(b){
      if ((b.t === 'check' || b.t === 'zuord' || (b.t === 'wahl' && b.hash)) && b.id) ids.push(b.id);
      if (b.t === 'tool' && b.texte) b.texte.forEach(function(x){ ids.push(x.id); });
      if (b.t === 'tool' && b.tool === 'schloss') ids.push(b.id);
    }); });
    return ids;
  }
  function pruefStand(K, S){
    var ids = pruefIds(K), ok = 0;
    ids.forEach(function(id){ if (S && S.geprueft && S.geprueft[id] && S.geprueft[id].ok) ok++; });
    return { ok:ok, gesamt:ids.length, ids:ids };
  }

  return { block:block, pruefStand:pruefStand, pruefIds:pruefIds, merke:merke, treffer:treffer };
})();
