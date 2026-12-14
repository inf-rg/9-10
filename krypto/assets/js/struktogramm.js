/* Struktogramm-Editor (Nassi-Shneiderman) für die Lernkarten: Anweisung, Schleife, Verzweigung.
   Gespeichert wird ein Baum im Lernstand: { seq:[ {id, a:'anw'|'schleife'|'wenn', text, kids|ja|nein} ] }.
   Lizenz: CC BY-NC-SA 4.0, Carsten Reinhardt, Rhein-Gymnasium Köln. */
var STG = (function(){
  'use strict';
  var esc = KR.esc, h = KR.h;
  var ART = {
    anw:      { name:'Anweisung',    leer:'Anweisung eingeben …' },
    schleife: { name:'Schleife',     leer:'Wiederhole für … / solange …' },
    wenn:     { name:'Verzweigung',  leer:'Bedingung, z. B. Nummer > 26?' }
  };
  var zaehler = 0;
  function neueId(){ return 's' + Date.now().toString(36) + (zaehler++).toString(36); }

  /* ---------- Darstellung ---------- */
  function seq(arr, slot, sel){
    var t = '<div class="stg-seq">';
    if (!arr.length) t += '<div class="stg-leer' + (sel && sel.slot === slot ? ' sel' : '') + '" data-slot="' + slot + '">∅ leer</div>';
    arr.forEach(function(k){ t += knoten(k, sel); });
    return t + '</div>';
  }
  function txt(k){ return k.text ? esc(k.text) : '<span class="stg-ph">' + esc(ART[k.a].leer) + '</span>'; }
  function knoten(k, sel){
    var s = sel && sel.id === k.id ? ' sel' : '';
    if (k.a === 'schleife')
      return '<div class="stg-el stg-sch' + s + '" data-id="' + k.id + '"><div class="stg-kopf">' + txt(k) + '</div><div class="stg-body">' + seq(k.kids, k.id + ':kids', sel) + '</div></div>';
    if (k.a === 'wenn')
      return '<div class="stg-el stg-wenn' + s + '" data-id="' + k.id + '"><div class="stg-bed"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><line x1="0" y1="0" x2="50" y2="100"/><line x1="100" y1="0" x2="50" y2="100"/></svg>' +
        '<div class="stg-btxt">' + txt(k) + '</div><span class="stg-ja">ja</span><span class="stg-nein">nein</span></div>' +
        '<div class="stg-zweige"><div>' + seq(k.ja, k.id + ':ja', sel) + '</div><div>' + seq(k.nein, k.id + ':nein', sel) + '</div></div></div>';
    return '<div class="stg-el stg-anw' + s + '" data-id="' + k.id + '">' + txt(k) + '</div>';
  }
  function html(D, sel){
    D = D && D.seq ? D : { seq:[] };
    return '<div class="stg">' + seq(D.seq, 'root', sel) + '</div>';
  }

  /* ---------- Baum-Hilfen ---------- */
  function liste(D, slot){
    if (slot === 'root') return D.seq;
    var p = slot.split(':'), f = finde(D, p[0]);
    return f ? f.knoten[p[1]] : null;
  }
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
  function elternListe(D, eltern){
    if (!eltern) return D.seq;
    var f = finde(D, eltern.id); return f ? f.arr : D.seq;
  }

  /* ---------- Editor ---------- */
  function editor(el, b, S){
    var D = S.antworten[b.id];
    if (!D || !D.seq) D = { seq:[] };
    var sel = null;
    var w = h('div', {class:'stg-editor'});
    w.innerHTML =
      '<div class="stg-leiste">' +
        '<button class="btn" data-x="anw">+ Anweisung</button><button class="btn" data-x="schleife">+ Schleife</button><button class="btn" data-x="wenn">+ Verzweigung</button>' +
        '<span class="stg-sp"></span>' +
        '<button class="btn ghost" data-x="hoch" title="nach oben">↑</button><button class="btn ghost" data-x="runter" title="nach unten">↓</button>' +
        '<button class="btn ghost" data-x="hinein" title="in die Schleife oder Verzweigung darüber schieben">↳ hinein</button><button class="btn ghost" data-x="heraus" title="aus der Schleife oder Verzweigung herausnehmen">⇤ heraus</button>' +
        '<button class="btn ghost" data-x="loeschen" title="löschen">🗑</button>' +
      '</div>' +
      '<div class="stg-textzeile"><b class="stg-was">Text</b><input type="text" class="stg-in" autocomplete="off" autocapitalize="sentences" spellcheck="false" placeholder="Tippe zuerst auf ein Feld im Struktogramm." disabled></div>' +
      '<div class="stg-flaeche"></div>' +
      '<p class="small" style="margin:6px 0 0">Tippe auf ein Feld, um es auszuwählen. Neue Bausteine kommen <b>unter</b> das ausgewählte Feld oder in ein leeres Feld (∅). Mit ↳ schiebst du einen Baustein in die Schleife oder Verzweigung darüber.</p>';
    el.appendChild(w);
    var fl = w.querySelector('.stg-flaeche'), inp = w.querySelector('.stg-in'), was = w.querySelector('.stg-was');

    function speichern(){ S.antworten[b.id] = D; KR.speichern(); }
    function zeichnen(){
      fl.innerHTML = html(D, sel);
      var k = sel && sel.id ? finde(D, sel.id) : null;
      inp.disabled = !k;
      if (k){ was.textContent = ART[k.knoten.a].name; inp.placeholder = ART[k.knoten.a].leer; if (document.activeElement !== inp) inp.value = k.knoten.text || ''; }
      else { was.textContent = 'Text'; inp.value = ''; inp.placeholder = sel && sel.slot ? 'Leeres Feld: füge oben einen Baustein ein.' : 'Tippe zuerst auf ein Feld im Struktogramm.'; }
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
      var z = fl.querySelector('[data-id="' + k.knoten.id + '"]');
      var ziel = z && (z.querySelector(':scope > .stg-kopf') || z.querySelector(':scope > .stg-bed > .stg-btxt') || z);
      if (ziel) ziel.innerHTML = txt(k.knoten);
    };
    w.querySelector('.stg-leiste').onclick = function(e){
      var x = e.target.closest('button'); if (!x || x.disabled) return;
      var a = x.getAttribute('data-x'), k = sel && sel.id ? finde(D, sel.id) : null;
      if (ART[a]){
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
      if (a === 'loeschen'){
        k.arr.splice(k.i, 1);
        sel = k.arr.length ? { id:k.arr[Math.max(0, k.i - 1)].id } : null;
      }
      if (a === 'hoch' && k.i > 0){ k.arr.splice(k.i - 1, 0, k.arr.splice(k.i, 1)[0]); }
      if (a === 'runter' && k.i < k.arr.length - 1){ k.arr.splice(k.i + 1, 0, k.arr.splice(k.i, 1)[0]); }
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

  /* Struktogramm als nummerierter Text (für die Lehrkraft-Ansicht und zum Vorlesen) */
  function alsText(D){
    if (!D || !D.seq) return '';
    var z = [];
    (function geh(arr, tiefe){
      arr.forEach(function(k){
        var e = new Array(tiefe + 1).join('    ');
        if (k.a === 'schleife'){ z.push(e + 'WIEDERHOLE ' + (k.text || '…')); geh(k.kids, tiefe + 1); }
        else if (k.a === 'wenn'){ z.push(e + 'WENN ' + (k.text || '…')); geh(k.ja, tiefe + 1); if (k.nein.length){ z.push(e + 'SONST'); geh(k.nein, tiefe + 1); } }
        else z.push(e + (k.text || '…'));
      });
    })(D.seq, 0);
    return z.join('\n');
  }

  return { editor:editor, html:html, alsText:alsText };
})();
