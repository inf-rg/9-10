/* Diagramm-Editoren der Lernkarten: Struktogramm (Nassi-Shneiderman) und Programmablaufplan (PAP).
   Beide bearbeiten denselben Baum aus Bausteinen und öffnen sich in einem eigenen Fenster.
   Gespeichert im Lernstand: { seq:[ {id, a:'anw'|'ea'|'schleife'|'wenn', text, kids|ja|nein} ] }.
   Lizenz: CC BY-NC-SA 4.0, Carsten Reinhardt, Rhein-Gymnasium Köln. */
var DIAGRAMM = (function(){
  'use strict';
  var esc = KR.esc, h = KR.h;
  var zaehler = 0;
  function neueId(){ return 's' + Date.now().toString(36) + (zaehler++).toString(36); }

  /* ================= Bausteine je Diagrammart ================= */
  var ARTEN = {
    stg: {
      titel:'Struktogramm', lang:'Struktogramm (Nassi-Shneiderman)',
      bausteine:[
        ['anw',      'Anweisung',   'Anweisung eingeben …'],
        ['schleife', 'Schleife',    'Wiederhole für … / solange …'],
        ['wenn',     'Verzweigung', 'Bedingung, z. B. Nummer > 26?']
      ]
    },
    pap: {
      titel:'Programmablaufplan', lang:'Programmablaufplan (Flussdiagramm)',
      bausteine:[
        ['anw',      'Anweisung',        'Anweisung eingeben …'],
        ['ea',       'Ein-/Ausgabe',     'z. B. Lies die Nachricht ein'],
        ['wenn',     'Verzweigung',      'Bedingung, z. B. Nummer > 26?'],
        ['schleife', 'Schleife',         'Bedingung, z. B. Noch ein Zeichen übrig?']
      ]
    }
  };
  function info(art, a){
    var b = ARTEN[art].bausteine.filter(function(x){ return x[0] === a; })[0] || ARTEN[art].bausteine[0];
    return { name:b[1], leer:b[2] };
  }

  /* ================= Baum-Hilfen ================= */
  function leer(){ return { seq:[] }; }
  function finde(D, id){
    var erg = null;
    (function such(arr, eltern){
      arr.forEach(function(k, i){
        if (erg) return;
        if (k.id === id){ erg = { arr:arr, i:i, knoten:k, eltern:eltern }; return; }
        ['kids', 'ja', 'nein'].forEach(function(x){ if (k[x]) such(k[x], k); });
      });
    })(D.seq, null);
    return erg;
  }
  function liste(D, slot){
    if (slot === 'root') return D.seq;
    var p = slot.split(':'), f = finde(D, p[0]);
    return f ? f.knoten[p[1]] : null;
  }
  function elternListe(D, eltern){
    if (!eltern) return D.seq;
    var f = finde(D, eltern.id); return f ? f.arr : D.seq;
  }
  function anzahl(D){ var n = 0; (function geh(a){ a.forEach(function(k){ n++; ['kids','ja','nein'].forEach(function(x){ if (k[x]) geh(k[x]); }); }); })(D && D.seq || []); return n; }

  /* ================= Struktogramm (HTML) ================= */
  function stgTxt(k){ return k.text ? esc(k.text) : '<span class="stg-ph">' + esc(info('stg', k.a).leer) + '</span>'; }
  function stgSeq(arr, slot, sel){
    var t = '<div class="stg-seq">';
    if (!arr.length) t += '<div class="stg-leer' + (sel && sel.slot === slot ? ' sel' : '') + '" data-slot="' + slot + '">∅ leer</div>';
    arr.forEach(function(k){ t += stgKnoten(k, sel); });
    return t + '</div>';
  }
  function stgKnoten(k, sel){
    var s = sel && sel.id === k.id ? ' sel' : '';
    if (k.a === 'schleife')
      return '<div class="stg-el stg-sch' + s + '" data-id="' + k.id + '"><div class="stg-kopf">' + stgTxt(k) + '</div><div class="stg-body">' + stgSeq(k.kids, k.id + ':kids', sel) + '</div></div>';
    if (k.a === 'wenn')
      return '<div class="stg-el stg-wenn' + s + '" data-id="' + k.id + '"><div class="stg-bed"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><line x1="0" y1="0" x2="50" y2="100"/><line x1="100" y1="0" x2="50" y2="100"/></svg>' +
        '<div class="stg-btxt">' + stgTxt(k) + '</div><span class="stg-ja">ja</span><span class="stg-nein">nein</span></div>' +
        '<div class="stg-zweige"><div>' + stgSeq(k.ja, k.id + ':ja', sel) + '</div><div>' + stgSeq(k.nein, k.id + ':nein', sel) + '</div></div></div>';
    return '<div class="stg-el stg-anw' + s + '" data-id="' + k.id + '">' + (k.a === 'ea' ? '<i>E/A:</i> ' : '') + stgTxt(k) + '</div>';
  }
  function stgHtml(D, sel){ D = D && D.seq ? D : leer(); return '<div class="stg">' + stgSeq(D.seq, 'root', sel) + '</div>'; }

  /* ================= Programmablaufplan (SVG) ================= */
  var PF = 7.4, ZH = 17, PFEIL = 26;          /* Zeichenbreite, Zeilenhöhe, Pfeillänge */
  function umbruch(t, max){
    var w = String(t).split(/\s+/), z = [], cur = '';
    w.forEach(function(x){ if (!x) return; if ((cur + ' ' + x).trim().length > max && cur){ z.push(cur); cur = x; } else cur = (cur + ' ' + x).trim(); });
    if (cur) z.push(cur);
    return z.length ? z : [''];
  }
  function textSvg(zeilen, x, y, ph, fett){
    var y0 = y - (zeilen.length - 1) * ZH / 2 + 5;
    return '<text x="' + x + '" y="' + y0 + '" class="' + (ph ? 'pap-ph' : '') + (fett ? ' pap-f' : '') + '">' + zeilen.map(function(z, i){ return '<tspan x="' + x + '" dy="' + (i ? ZH : 0) + '">' + esc(z) + '</tspan>'; }).join('') + '</text>';
  }
  function linie(pkte, pfeil){ return '<polyline class="pap-l" points="' + pkte.map(function(p){ return p[0] + ',' + p[1]; }).join(' ') + '"' + (pfeil ? ' marker-end="url(#pap-pf)"' : '') + '/>'; }

  /* Jedes Layout: {L, R, H, z(x, y)} – Achse bei x, Eingang oben (x, y), Ausgang unten (x, y + H). */
  function papKasten(k, sel){
    var ph = !k.text, zeilen = umbruch(k.text || info('pap', k.a).leer, 24);
    var lang = Math.max.apply(null, zeilen.map(function(z){ return z.length; }));
    var w = Math.max(150, lang * PF + 34), hh = Math.max(44, zeilen.length * ZH + 20);
    var schief = k.a === 'ea' ? 14 : 0;
    return { L:w / 2 + schief, R:w / 2 + schief, H:hh, z:function(x, y){
      var s = sel && sel.id === k.id ? ' sel' : '', form;
      if (k.a === 'ea') form = '<polygon class="pap-form' + s + '" points="' + (x - w / 2 + schief) + ',' + y + ' ' + (x + w / 2 + schief) + ',' + y + ' ' + (x + w / 2 - schief) + ',' + (y + hh) + ' ' + (x - w / 2 - schief) + ',' + (y + hh) + '"/>';
      else form = '<rect class="pap-form' + s + '" x="' + (x - w / 2) + '" y="' + y + '" width="' + w + '" height="' + hh + '" rx="3"/>';
      return '<g data-id="' + k.id + '">' + form + textSvg(zeilen, x, y + hh / 2, ph) + '</g>';
    }};
  }
  function papRaute(k, sel){
    var ph = !k.text, zeilen = umbruch(k.text || info('pap', k.a).leer, 18);
    var lang = Math.max.apply(null, zeilen.map(function(z){ return z.length; }));
    var w = Math.max(150, lang * PF * 1.55 + 40), hh = Math.max(64, zeilen.length * ZH * 1.6 + 30);
    return { w:w, h:hh, z:function(x, y){
      var s = sel && sel.id === k.id ? ' sel' : '';
      return '<g data-id="' + k.id + '"><polygon class="pap-form' + s + '" points="' + x + ',' + y + ' ' + (x + w / 2) + ',' + (y + hh / 2) + ' ' + x + ',' + (y + hh) + ' ' + (x - w / 2) + ',' + (y + hh / 2) + '"/>' + textSvg(zeilen, x, y + hh / 2, ph) + '</g>';
    }};
  }
  var EDIT = false;
  function papLeer(slot, sel){
    if (!EDIT) return { L:4, R:4, H:24, z:function(x, y){ return linie([[x, y], [x, y + 24]]); } };
    return { L:16, R:16, H:34, z:function(x, y){
      var s = sel && sel.slot === slot ? ' sel' : '';
      return linie([[x, y], [x, y + 4]]) + '<g data-slot="' + slot + '"><circle class="pap-leer' + s + '" cx="' + x + '" cy="' + (y + 17) + '" r="13"/><text x="' + x + '" y="' + (y + 22) + '" class="pap-ph">∅</text></g>' + linie([[x, y + 30], [x, y + 34]]);
    }};
  }
  function papSeq(arr, slot, sel){
    if (!arr.length) return papLeer(slot, sel);
    var teile = arr.map(function(k){ return papKnoten(k, sel); });
    var L = 0, R = 0, H = 0;
    teile.forEach(function(t, i){ L = Math.max(L, t.L); R = Math.max(R, t.R); H += t.H + (i ? PFEIL : 0); });
    return { L:L, R:R, H:H, z:function(x, y){
      var s = '', yy = y;
      teile.forEach(function(t, i){
        if (i){ s += linie([[x, yy], [x, yy + PFEIL]], true); yy += PFEIL; }
        s += t.z(x, yy); yy += t.H;
      });
      return s;
    }};
  }
  function papKnoten(k, sel){
    if (k.a === 'wenn'){
      var r = papRaute(k, sel), ja = papSeq(k.ja, k.id + ':ja', sel), ne = papSeq(k.nein, k.id + ':nein', sel);
      var xl = Math.max(r.w / 2 + 10, ja.R + 22), xr = Math.max(r.w / 2 + 10, ne.L + 22), hz = Math.max(ja.H, ne.H);
      return { L:Math.max(xl + ja.L, r.w / 2), R:Math.max(xr + ne.R, r.w / 2), H:r.h + 22 + hz + 26, z:function(x, y){
        var ym = y + r.h / 2, yb = y + r.h + 22, ye = yb + hz + 26;
        return r.z(x, y) +
          linie([[x - r.w / 2, ym], [x - xl, ym], [x - xl, yb]], true) + '<text class="pap-lab" x="' + (x - r.w / 2 - 6) + '" y="' + (ym - 6) + '" text-anchor="end">ja</text>' +
          linie([[x + r.w / 2, ym], [x + xr, ym], [x + xr, yb]], true) + '<text class="pap-lab" x="' + (x + r.w / 2 + 6) + '" y="' + (ym - 6) + '" text-anchor="start">nein</text>' +
          ja.z(x - xl, yb) + ne.z(x + xr, yb) +
          linie([[x - xl, yb + ja.H], [x - xl, ye - 10], [x, ye - 10]]) + linie([[x + xr, yb + ne.H], [x + xr, ye - 10], [x, ye - 10]]) + linie([[x, ye - 10], [x, ye]]);
      }};
    }
    if (k.a === 'schleife'){
      var q = papRaute(k, sel), b = papSeq(k.kids, k.id + ':kids', sel);
      var xl = Math.max(b.L, q.w / 2) + 26, xr = Math.max(b.R, q.w / 2) + 26;
      return { L:xl, R:xr, H:q.h + PFEIL + b.H + 18 + 22, z:function(x, y){
        var ym = y + q.h / 2, yb = y + q.h + PFEIL, yu = yb + b.H + 18, ye = yu + 22;
        return q.z(x, y) +
          linie([[x, y + q.h], [x, yb]], true) + '<text class="pap-lab" x="' + (x + 8) + '" y="' + (y + q.h + 16) + '">ja</text>' +
          b.z(x, yb) +
          linie([[x, yb + b.H], [x, yu], [x - xl, yu], [x - xl, ym], [x - q.w / 2, ym]], true) +
          linie([[x + q.w / 2, ym], [x + xr, ym], [x + xr, ye - 8], [x, ye - 8], [x, ye]], true) + '<text class="pap-lab" x="' + (x + q.w / 2 + 6) + '" y="' + (ym - 6) + '">nein</text>';
      }};
    }
    return papKasten(k, sel);
  }
  function papOval(t){ var w = 110, hh = 36; return { L:w / 2, R:w / 2, H:hh, z:function(x, y){ return '<rect class="pap-form pap-oval" x="' + (x - w / 2) + '" y="' + y + '" width="' + w + '" height="' + hh + '" rx="18"/>' + textSvg([t], x, y + hh / 2, false, true); } }; }
  function papSvg(D, sel){
    D = D && D.seq ? D : leer();
    var st = papOval('Start'), en = papOval('Ende'), m = papSeq(D.seq, 'root', sel);
    var L = Math.max(st.L, m.L, en.L) + 20, R = Math.max(st.R, m.R, en.R) + 20, H = st.H + PFEIL + m.H + PFEIL + en.H + 24;
    var x = L, y = 12, s = st.z(x, y); y += st.H;
    s += linie([[x, y], [x, y + PFEIL]], true); y += PFEIL;
    s += m.z(x, y); y += m.H;
    s += linie([[x, y], [x, y + PFEIL]], true); y += PFEIL;
    s += en.z(x, y);
    return '<svg class="pap" width="' + (L + R) + '" height="' + H + '" viewBox="0 0 ' + (L + R) + ' ' + H + '" role="img" aria-label="Programmablaufplan">' +
      '<defs><marker id="pap-pf" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="#14233a"/></marker></defs>' + s + '</svg>';
  }

  function html(art, D, sel, edit){
    if (art !== 'pap') return stgHtml(D, sel);
    EDIT = !!edit; var t = '<div class="pap-box">' + papSvg(D, sel) + '</div>'; EDIT = false; return t;
  }

  /* ================= Editor (im eigenen Fenster) ================= */
  function oeffne(art, b, S, fertig){
    var A = ARTEN[art], id = b.id + (art === 'pap' ? '.pap' : '');
    var D = S.antworten[id];
    if (!D || !D.seq) D = leer();
    var sel = null;
    var dlg = KR.dialog('<h2>' + (art === 'pap' ? '⬦' : '▤') + ' ' + esc(A.lang) + '</h2><div class="dg-ed"></div>', { editor:true, zu:function(){ if (fertig) fertig(); } });
    var w = dlg.el.querySelector('.dg-ed');
    w.innerHTML =
      '<div class="stg-leiste">' + A.bausteine.map(function(x){ return '<button class="btn" data-x="' + x[0] + '">+ ' + esc(x[1]) + '</button>'; }).join('') +
        '<span class="stg-sp"></span>' +
        '<button class="btn ghost" data-x="hoch" title="nach oben">↑</button><button class="btn ghost" data-x="runter" title="nach unten">↓</button>' +
        '<button class="btn ghost" data-x="hinein" title="in die Schleife oder Verzweigung darüber schieben">↳ hinein</button><button class="btn ghost" data-x="heraus" title="aus der Schleife oder Verzweigung herausnehmen">⇤ heraus</button>' +
        '<button class="btn ghost" data-x="loeschen" title="löschen">🗑</button>' +
      '</div>' +
      '<div class="stg-textzeile"><b class="stg-was">Text</b><input type="text" class="stg-in" autocomplete="off" autocapitalize="sentences" spellcheck="false" disabled></div>' +
      '<div class="dg-flaeche"></div>' +
      '<p class="small" style="margin:6px 0 0">Tippe auf ein Feld, um es auszuwählen. Neue Bausteine kommen <b>unter</b> das ausgewählte Feld oder in ein leeres Feld (∅). Mit ↳ schiebst du einen Baustein in die Schleife oder Verzweigung darüber. Beim Schließen wird alles gespeichert.</p>';
    var fl = w.querySelector('.dg-flaeche'), inp = w.querySelector('.stg-in'), was = w.querySelector('.stg-was');

    function speichern(){ S.antworten[id] = D; KR.speichern(); }
    function zeichnen(){
      fl.innerHTML = html(art, D, sel, true);
      var k = sel && sel.id ? finde(D, sel.id) : null;
      inp.disabled = !k;
      if (k){ var i = info(art, k.knoten.a); was.textContent = i.name; inp.placeholder = i.leer; if (document.activeElement !== inp) inp.value = k.knoten.text || ''; }
      else { was.textContent = 'Text'; inp.value = ''; inp.placeholder = sel && sel.slot ? 'Leeres Feld: füge oben einen Baustein ein.' : 'Tippe zuerst auf ein Feld im Diagramm.'; }
      ['hoch','runter','hinein','heraus','loeschen'].forEach(function(x){ w.querySelector('[data-x="' + x + '"]').disabled = !k; });
    }
    fl.onclick = function(e){
      var s = e.target.closest('[data-slot]'), n = e.target.closest('[data-id]');
      if (s && (!n || n.contains(s))) sel = { slot:s.getAttribute('data-slot') };
      else if (n) sel = { id:n.getAttribute('data-id') };
      else sel = null;
      zeichnen();
    };
    inp.oninput = function(){
      var k = sel && sel.id ? finde(D, sel.id) : null; if (!k) return;
      k.knoten.text = inp.value; speichern();
      var sx = fl.scrollLeft, sy = fl.scrollTop;
      fl.innerHTML = html(art, D, sel, true); fl.scrollLeft = sx; fl.scrollTop = sy;
    };
    w.querySelector('.stg-leiste').onclick = function(e){
      var x = e.target.closest('button'); if (!x || x.disabled) return;
      var a = x.getAttribute('data-x'), k = sel && sel.id ? finde(D, sel.id) : null;
      if (A.bausteine.some(function(y){ return y[0] === a; })){
        var neu = { id:neueId(), a:a, text:'' };
        if (a === 'schleife') neu.kids = [];
        if (a === 'wenn'){ neu.ja = []; neu.nein = []; }
        if (k) k.arr.splice(k.i + 1, 0, neu);
        else if (sel && sel.slot) (liste(D, sel.slot) || D.seq).push(neu);
        else D.seq.push(neu);
        sel = { id:neu.id };
        speichern(); zeichnen(); inp.value = ''; inp.focus();
        return;
      }
      if (!k) return;
      if (a === 'loeschen'){ k.arr.splice(k.i, 1); sel = k.arr.length ? { id:k.arr[Math.max(0, k.i - 1)].id } : null; }
      if (a === 'hoch' && k.i > 0) k.arr.splice(k.i - 1, 0, k.arr.splice(k.i, 1)[0]);
      if (a === 'runter' && k.i < k.arr.length - 1) k.arr.splice(k.i + 1, 0, k.arr.splice(k.i, 1)[0]);
      if (a === 'hinein' && k.i > 0){
        var vor = k.arr[k.i - 1];
        if (vor.a === 'schleife' || vor.a === 'wenn'){ k.arr.splice(k.i, 1); (vor.a === 'schleife' ? vor.kids : vor.ja).push(k.knoten); }
      }
      if (a === 'heraus' && k.eltern){
        var ea = elternListe(D, k.eltern), ei = ea.indexOf(k.eltern);
        k.arr.splice(k.i, 1); ea.splice(ei + 1, 0, k.knoten);
      }
      speichern(); zeichnen();
    };
    zeichnen();
  }

  /* ================= Block auf der Karte: Auswahl + Vorschau ================= */
  function block(el, b, S){
    var w = h('div', {class:'dg-wahl'});
    el.appendChild(w);
    function bauen(){
      var stg = S.antworten[b.id], pap = S.antworten[b.id + '.pap'];
      var t = '<div class="dg-knoepfe">' +
        '<button class="btn deep" data-art="stg">▤ Struktogramm' + (anzahl(stg) ? ' bearbeiten' : '') + '</button>' +
        '<button class="btn deep" data-art="pap">⬦ Programmablaufplan' + (anzahl(pap) ? ' bearbeiten' : '') + '</button></div>';
      if (!anzahl(stg) && !anzahl(pap)) t += '<p class="small" style="margin:6px 0 0">Wähle eine Darstellung. Der Editor öffnet sich in einem eigenen Fenster.</p>';
      if (anzahl(stg)) t += '<div class="dg-vorschau" data-art="stg"><div class="small"><b>Dein Struktogramm</b> – zum Bearbeiten antippen</div>' + stgHtml(stg) + '</div>';
      if (anzahl(pap)) t += '<div class="dg-vorschau" data-art="pap"><div class="small"><b>Dein Programmablaufplan</b> – zum Bearbeiten antippen</div><div class="pap-box">' + papSvg(pap) + '</div></div>';
      w.innerHTML = t;
    }
    w.onclick = function(e){ var x = e.target.closest('[data-art]'); if (x) oeffne(x.getAttribute('data-art'), b, S, bauen); };
    bauen();
  }

  /* Als eingerückter Text (Lehrkraft-Ansicht) */
  function alsText(D){
    if (!D || !D.seq) return '';
    var z = [];
    (function geh(arr, tiefe){
      arr.forEach(function(k){
        var e = new Array(tiefe + 1).join('    ');
        if (k.a === 'schleife'){ z.push(e + 'WIEDERHOLE ' + (k.text || '…')); geh(k.kids, tiefe + 1); }
        else if (k.a === 'wenn'){ z.push(e + 'WENN ' + (k.text || '…')); geh(k.ja, tiefe + 1); if (k.nein.length){ z.push(e + 'SONST'); geh(k.nein, tiefe + 1); } }
        else z.push(e + (k.a === 'ea' ? 'EIN/AUS: ' : '') + (k.text || '…'));
      });
    })(D.seq, 0);
    return z.join('\n');
  }

  return { block:block, oeffne:oeffne, html:html, alsText:alsText, anzahl:anzahl };
})();
