/* Kleiner Texteditor für die Lernkarten: fett, kursiv, unterstrichen, Listen, Tabellen, rückgängig.
   Er öffnet sich über den Knopf »✎ Editor« neben einem Textfeld in einem eigenen Fenster. Beim Schließen wird
   der Inhalt als einfache Textschreibweise ins Textfeld geschrieben, damit er dort lesbar bleibt:
     **fett**  *kursiv*  __unterstrichen__  »- « Aufzählung  »1. « Nummerierung  »| a | b |« Tabelle
   Beim erneuten Öffnen wird daraus wieder die formatierte Ansicht. Klassisches Skript, keine Module.
   Lizenz: CC BY-NC-SA 4.0, Carsten Reinhardt, Rhein-Gymnasium Köln. */
var EDITOR = (function(){
  'use strict';
  var esc = KR.esc, h = KR.h, $ = KR.$, $all = KR.$all;
  var ERLAUBT = { B:1, STRONG:1, I:1, EM:1, U:1, BR:1, P:1, DIV:1, UL:1, OL:1, LI:1, TABLE:1, THEAD:1, TBODY:1, TR:1, TD:1, TH:1 };
  var BLOCK = { P:1, DIV:1, LI:1, TR:1 };

  /* ---------- Bereinigen: nur erlaubte Tags, keine Attribute, keine Skripte ---------- */
  function bereinige(html){
    var doc = new DOMParser().parseFromString('<div>' + String(html || '') + '</div>', 'text/html');
    function knoten(n){
      if (n.nodeType === 3) return document.createTextNode(n.nodeValue);
      if (n.nodeType !== 1) return null;
      var tag = n.tagName.toUpperCase();
      if (tag === 'SCRIPT' || tag === 'STYLE') return null;
      var kinder = document.createDocumentFragment();
      Array.prototype.forEach.call(n.childNodes, function(c){ var k = knoten(c); if (k) kinder.appendChild(k); });
      if (!ERLAUBT[tag]){
        // nicht erlaubtes Element: Inhalt behalten, Blockelemente als Zeilenumbruch
        if (/^(H[1-6]|SECTION|ARTICLE|BLOCKQUOTE|PRE)$/.test(tag)){ var d = document.createElement('div'); d.appendChild(kinder); return d; }
        return kinder;
      }
      var e = document.createElement(tag === 'STRONG' ? 'b' : tag === 'EM' ? 'i' : tag.toLowerCase());
      e.appendChild(kinder); return e;
    }
    var out = document.createElement('div');
    Array.prototype.forEach.call(doc.body.firstChild.childNodes, function(c){ var k = knoten(c); if (k) out.appendChild(k); });
    return out.innerHTML;
  }
  function istHtml(s){ return /<\/?(b|i|u|br|p|div|ul|ol|li|table|tr|td|th)\b/i.test(String(s || '')); }
  function alsHtml(s){ return istHtml(s) ? bereinige(s) : esc(s).replace(/\n/g, '<br>'); }
  function leer(html){ var d = document.createElement('div'); d.innerHTML = html; return !d.textContent.trim() && !d.querySelector('table'); }

  /* ---------- Werkzeugleiste ---------- */
  var KNOEPFE = [
    ['bold', '<b>F</b>', 'Fett'], ['italic', '<i>K</i>', 'Kursiv'], ['underline', '<u>U</u>', 'Unterstrichen'], ['|'],
    ['insertUnorderedList', '• Liste', 'Aufzählung'], ['insertOrderedList', '1. Liste', 'Nummerierte Liste'], ['|'],
    ['tabelle', '▦ Tabelle', 'Tabelle einfügen'], ['|'],
    ['undo', '↶', 'Rückgängig'], ['redo', '↷', 'Wiederholen']
  ];
  var TAB_KNOEPFE = [
    ['zeileDazu', '+ Zeile', 'Zeile darunter einfügen'], ['spalteDazu', '+ Spalte', 'Spalte rechts einfügen'],
    ['zeileWeg', '− Zeile', 'Zeile löschen'], ['spalteWeg', '− Spalte', 'Spalte löschen'], ['tabelleWeg', '✕ Tabelle', 'Tabelle löschen']
  ];

  function create(opt){
    var wrap = h('div', {class:'ed'});
    var leiste = h('div', {class:'ed-leiste', role:'toolbar', 'aria-label':'Formatierung'});
    leiste.innerHTML = KNOEPFE.map(function(k){ return k[0] === '|' ? '<span class="ed-sep"></span>' : '<button type="button" data-c="' + k[0] + '" title="' + k[2] + '" aria-label="' + k[2] + '">' + k[1] + '</button>'; }).join('') +
      '<span class="ed-tab">' + TAB_KNOEPFE.map(function(k){ return '<button type="button" data-c="' + k[0] + '" title="' + k[2] + '">' + k[1] + '</button>'; }).join('') + '</span>';
    var fl = h('div', {class:'ed-flaeche fill', contenteditable:'true', role:'textbox', 'aria-multiline':'true', spellcheck:'true'});
    fl.style.minHeight = ((opt.rows || 3) * 24 + 18) + 'px';
    fl.innerHTML = opt.html != null ? bereinige(opt.html) : alsHtml(opt.wert || '');
    wrap.appendChild(leiste); wrap.appendChild(fl);

    var gemerkt = null;
    function merken(){ var s = window.getSelection(); if (s.rangeCount && fl.contains(s.anchorNode)) gemerkt = s.getRangeAt(0).cloneRange(); }
    function zurueck(){ fl.focus(); if (gemerkt){ var s = window.getSelection(); s.removeAllRanges(); s.addRange(gemerkt); } }
    function geaendert(){ if (opt.onChange){ var v = bereinige(fl.innerHTML); opt.onChange(leer(v) ? '' : v); } status(); }
    function zelle(){ var s = window.getSelection(); if (!s.rangeCount) return null; var n = s.anchorNode; while (n && n !== fl){ if (n.nodeType === 1 && /^(TD|TH)$/.test(n.tagName)) return n; n = n.parentNode; } return null; }
    function status(){
      var z = zelle(); wrap.classList.toggle('in-tabelle', !!z);
      ['bold','italic','underline','insertUnorderedList','insertOrderedList'].forEach(function(c){ var b = $('[data-c="' + c + '"]', leiste); try { b.classList.toggle('an', document.queryCommandState(c) && fl.contains(window.getSelection().anchorNode)); } catch(e){} });
    }
    function setzeCursor(el){ var r = document.createRange(); r.selectNodeContents(el); r.collapse(true); var s = window.getSelection(); s.removeAllRanges(); s.addRange(r); }

    function tabelleEinfuegen(z, s){
      var t = '<table><tbody>';
      for (var i = 0; i < z; i++){ t += '<tr>'; for (var j = 0; j < s; j++) t += '<td><br></td>'; t += '</tr>'; }
      t += '</tbody></table><div><br></div>';
      zurueck();
      if (!document.execCommand('insertHTML', false, t)) fl.insertAdjacentHTML('beforeend', t);
      var neu = fl.querySelectorAll('table'); var tb = neu[neu.length - 1];
      $all('table', fl).forEach(function(x){ var s2 = window.getSelection(); if (s2.rangeCount && x.contains(s2.anchorNode)) tb = x; });
      geaendert();
    }
    function tabellenWahl(){
      merken();
      var html = '<h2>Tabelle einfügen</h2><p class="small">Tippe auf die Größe der Tabelle. Zeilen und Spalten kannst du später noch ergänzen.</p><div class="ed-raster">';
      for (var i = 1; i <= 6; i++) for (var j = 1; j <= 6; j++) html += '<button type="button" data-z="' + i + '" data-s="' + j + '" aria-label="' + i + ' Zeilen, ' + j + ' Spalten"></button>';
      html += '</div><p class="ed-groesse">1 × 1</p>';
      var d = KR.dialog(html), r = $('.ed-raster', d.el);
      function markiere(z, s){ $all('button', r).forEach(function(b){ b.classList.toggle('an', +b.getAttribute('data-z') <= z && +b.getAttribute('data-s') <= s); }); $('.ed-groesse', d.el).textContent = z + ' Zeilen × ' + s + ' Spalten'; }
      r.addEventListener('pointerover', function(e){ var b = e.target.closest('button'); if (b) markiere(+b.getAttribute('data-z'), +b.getAttribute('data-s')); });
      r.onclick = function(e){ var b = e.target.closest('button'); if (!b) return; d.zu(); tabelleEinfuegen(+b.getAttribute('data-z'), +b.getAttribute('data-s')); };
    }
    function tabellenBefehl(c){
      var z = zelle(); if (!z) return;
      var tr = z.parentNode, tb = tr.closest('table'), idx = Array.prototype.indexOf.call(tr.children, z);
      if (c === 'zeileDazu'){ var n = tr.cloneNode(true); $all('td,th', n).forEach(function(x){ x.innerHTML = '<br>'; }); tr.parentNode.insertBefore(n, tr.nextSibling); setzeCursor(n.children[0]); }
      if (c === 'spalteDazu'){ $all('tr', tb).forEach(function(r){ var ref = r.children[idx]; var neu = document.createElement(ref && ref.tagName === 'TH' ? 'th' : 'td'); neu.innerHTML = '<br>'; r.insertBefore(neu, ref ? ref.nextSibling : null); }); setzeCursor(tr.children[idx + 1]); }
      if (c === 'zeileWeg'){ var naechste = tr.nextElementSibling || tr.previousElementSibling; if ($all('tr', tb).length <= 1){ tb.remove(); } else { tr.remove(); if (naechste) setzeCursor(naechste.children[Math.min(idx, naechste.children.length - 1)]); } }
      if (c === 'spalteWeg'){ if (tr.children.length <= 1){ tb.remove(); } else { $all('tr', tb).forEach(function(r){ if (r.children[idx]) r.children[idx].remove(); }); setzeCursor(tr.children[Math.min(idx, tr.children.length - 1)]); } }
      if (c === 'tabelleWeg'){ if (confirm('Die ganze Tabelle löschen?')) tb.remove(); }
      geaendert();
    }

    // Knöpfe: pointerdown verhindert, dass der Fokus (und damit die Auswahl) verloren geht
    leiste.addEventListener('mousedown', function(e){ if (e.target.closest('button')) e.preventDefault(); });
    leiste.addEventListener('click', function(e){
      var b = e.target.closest('button'); if (!b) return; var c = b.getAttribute('data-c');
      if (c === 'tabelle') return tabellenWahl();
      if (/^(zeile|spalte|tabelle)/.test(c)) return tabellenBefehl(c);
      if (!fl.contains(document.activeElement) && document.activeElement !== fl) zurueck();
      try { document.execCommand('styleWithCSS', false, false); } catch(e2){}
      document.execCommand(c, false, null);
      geaendert();
    });
    fl.addEventListener('input', geaendert);
    fl.addEventListener('keyup', status); fl.addEventListener('mouseup', status); fl.addEventListener('focus', status);
    document.addEventListener('selectionchange', function(){ if (fl.contains(window.getSelection().anchorNode)){ merken(); status(); } });
    // Tab in Tabellen: zur nächsten Zelle (am Ende neue Zeile)
    fl.addEventListener('keydown', function(e){
      if (e.key !== 'Tab') return; var z = zelle(); if (!z) return; e.preventDefault();
      var alle = $all('td,th', z.closest('table')), i = alle.indexOf(z) + (e.shiftKey ? -1 : 1);
      if (i >= alle.length){ tabellenBefehl('zeileDazu'); return; }
      if (i >= 0) setzeCursor(alle[i]);
    });
    // Einfügen aus Word, Webseiten usw.: bereinigtes HTML
    fl.addEventListener('paste', function(e){
      var cd = e.clipboardData; if (!cd) return;
      var html = cd.getData('text/html'), txt = cd.getData('text/plain');
      e.preventDefault();
      var ein = html ? bereinige(html) : esc(txt).replace(/\r?\n/g, '<br>');
      document.execCommand('insertHTML', false, ein);
      geaendert();
    });
    wrap.html = function(){ var v = bereinige(fl.innerHTML); return leer(v) ? '' : v; };
    wrap.fokus = function(){ fl.focus(); var r = document.createRange(); r.selectNodeContents(fl); r.collapse(false); var s2 = window.getSelection(); s2.removeAllRanges(); s2.addRange(r); };
    return wrap;
  }

  /* ---------- HTML → Textschreibweise (für das Textfeld) ---------- */
  function zuText(html){
    var d = document.createElement('div'); d.innerHTML = bereinige(html);
    var zeilen = [], puffer = '';
    function flush(){ if (puffer !== ''){ puffer.split('\n').forEach(function(z){ zeilen.push(z.replace(/\s+$/, '')); }); puffer = ''; } }
    function inl(n){
      if (n.nodeType === 3) return n.nodeValue.replace(/\u00a0/g, ' ').replace(/\n/g, ' ');
      if (n.nodeType !== 1) return '';
      var t = n.tagName, innen = Array.prototype.map.call(n.childNodes, inl).join('');
      if (t === 'BR') return '\n';
      var m = t === 'B' ? '**' : t === 'I' ? '*' : t === 'U' ? '__' : '';
      if (m && innen.trim()){ var a = innen.match(/^\s*/)[0], e = innen.match(/\s*$/)[0]; return a + m + innen.trim() + m + e; }
      return innen;
    }
    function leerzeile(){ if (zeilen.length && zeilen[zeilen.length - 1] !== '') zeilen.push(''); }
    function tabelle(tb){
      var rows = $all('tr', tb).map(function(tr){ return Array.prototype.map.call(tr.children, function(c){ return inl(c).replace(/\n/g, ' ').replace(/\|/g, '/').trim(); }); });
      if (!rows.length) return;
      var n = Math.max.apply(null, rows.map(function(r){ return r.length; })), w = [];
      for (var j = 0; j < n; j++){ w[j] = 3; rows.forEach(function(r){ w[j] = Math.max(w[j], (r[j] || '').length); }); }
      function zeile(r){ var s2 = '|'; for (var j2 = 0; j2 < n; j2++){ var c = r[j2] || ''; s2 += ' ' + c + new Array(w[j2] - c.length + 1).join(' ') + ' |'; } return s2; }
      flush(); leerzeile();
      rows.forEach(function(r, i){ zeilen.push(zeile(r)); if (i === 0) zeilen.push('|' + w.map(function(x){ return ' ' + new Array(x + 1).join('-') + ' |'; }).join('')); });
      zeilen.push('');
    }
    function liste(l){
      flush(); leerzeile();
      $all(':scope > li', l).forEach(function(li, i){ zeilen.push((l.tagName === 'OL' ? (i + 1) + '. ' : '- ') + inl(li).replace(/\n/g, ' ').trim()); });
      zeilen.push('');
    }
    function block(el){
      Array.prototype.forEach.call(el.childNodes, function(n){
        if (n.nodeType === 1 && n.tagName === 'TABLE') return tabelle(n);
        if (n.nodeType === 1 && (n.tagName === 'UL' || n.tagName === 'OL')) return liste(n);
        if (n.nodeType === 1 && (n.tagName === 'DIV' || n.tagName === 'P')){ flush(); var vor = zeilen.length; block(n); flush(); if (zeilen.length === vor) zeilen.push(''); return; }
        puffer += inl(n);
      });
    }
    block(d); flush();
    while (zeilen.length && zeilen[zeilen.length - 1] === '') zeilen.pop();
    return zeilen.join('\n');
  }

  /* ---------- Textschreibweise → HTML (für den Editor und die Lehrkraft-Ansicht) ---------- */
  function inline(s){
    return esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/__(.+?)__/g, '<u>$1</u>').replace(/\*(.+?)\*/g, '<i>$1</i>');
  }
  function zuHtml(text){
    if (istHtml(text)) return bereinige(text);
    var L = String(text || '').replace(/\r/g, '').split('\n'), out = '', i = 0;
    function istTab(z){ return /^\s*\|.*\|\s*$/.test(z); }
    function zellen(z){ return z.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map(function(c){ return c.trim(); }); }
    while (i < L.length){
      var z = L[i];
      if (istTab(z)){
        var rows = [];
        while (i < L.length && istTab(L[i])){ var c = zellen(L[i]); if (!c.every(function(x){ return /^:?-{2,}:?$/.test(x); })) rows.push(c); i++; }
        out += '<table><tbody>' + rows.map(function(r){ return '<tr>' + r.map(function(x){ return '<td>' + (inline(x) || '<br>') + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table>';
        if (i < L.length && L[i].trim() === '') i++;
        continue;
      }
      var ul = /^\s*[-•]\s+(.*)$/, ol = /^\s*\d+[.)]\s+(.*)$/;
      if (ul.test(z) || ol.test(z)){
        var re = ul.test(z) ? ul : ol, tag = re === ul ? 'ul' : 'ol', items = [];
        while (i < L.length && re.test(L[i])){ items.push(inline(re.exec(L[i])[1])); i++; }
        out += '<' + tag + '>' + items.map(function(x){ return '<li>' + x + '</li>'; }).join('') + '</' + tag + '>';
        if (i < L.length && L[i].trim() === '') i++;
        continue;
      }
      // Leerzeile direkt vor einer Tabelle oder Liste ist nur ein Trenner
      if (!z.trim() && i + 1 < L.length && (istTab(L[i + 1]) || ul.test(L[i + 1]) || ol.test(L[i + 1]))){ i++; continue; }
      out += '<div>' + (z.trim() ? inline(z) : '<br>') + '</div>';
      i++;
    }
    return out;
  }

  /* ---------- Editor als eigenes Fenster zu einem Textfeld ---------- */
  function oeffne(ta, titel){
    var d = KR.dialog('<h2>✎ ' + esc(titel || 'Editor') + '</h2><div class="ed-platz"></div>' +
      '<div class="ed-fuss"><span class="small">Beim Schließen wird der Text automatisch ins Textfeld übernommen.</span><button class="btn or ed-ok" type="button">Übernehmen ✔</button></div>',
      { editor:true, zu:function(){
        ta.value = zuText(ed.html());
        ta.dispatchEvent(new Event('input', {bubbles:true}));
        KR.fuelle(ta.closest('.scroll'));
        ta.focus();
      } });
    var ed = create({ html:zuHtml(ta.value), rows:8 });
    if (ta.classList.contains('mono')) ed.classList.add('ed-mono');
    $('.ed-platz', d.el).appendChild(ed);
    $('.ed-ok', d.el).onclick = d.zu;
    setTimeout(ed.fokus, 30);
    return d;
  }
  /* Knopf »✎ Editor« zu einem Textfeld */
  function knopf(ta, titel, mini){
    var b = h('button', {type:'button', class:mini ? 'ed-mini' : 'btn ghost ed-knopf', title:'Im Editor öffnen: Formatierungen und Tabellen', 'aria-label':'Im Editor öffnen'}, mini ? '✎' : '✎ Editor');
    b.onclick = function(){ oeffne(ta, titel); };
    return b;
  }
  /* Kleiner ✎-Knopf in jeder Tabellenzelle mit Textfeld */
  function zellen(root, titel){
    $all('td > textarea', root).forEach(function(ta){
      var td = ta.parentNode; if ($('.ed-mini', td)) return;
      td.classList.add('ed-zelle');
      var th = td.closest('table').rows[0].cells[td.cellIndex];
      var zeile = td.parentNode.cells[0];
      var t = (titel ? titel + ' – ' : '') + (th ? th.textContent : '') + (zeile && zeile !== td && zeile.textContent.trim() ? ' (' + zeile.textContent.trim() + ')' : '');
      td.appendChild(knopf(ta, t, true));
    });
  }

  return { create:create, oeffne:oeffne, knopf:knopf, zellen:zellen, bereinige:bereinige, zuText:zuText, zuHtml:zuHtml, istHtml:istHtml };
})();
