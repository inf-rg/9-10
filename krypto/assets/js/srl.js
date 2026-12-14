/* SRL-Seite »Mein Lernprozess« nach dem Vorbild der Ozobot-Lernkarten (inf-rg/5-6), bewusst nur an wenigen Stellen:
   Stunde 6 (Werkstatt): ganze Seite – Emotionen steuern · Ziel und Teilziele · Motivation steuern
   Stunde 9 (Urteil schreiben): nur »Meine Motivation steuern«
   Gespeichert in karten[n].srl. Abschluss: Rückblick mit Teilzielen und der Frage zur Motivation.
   Lizenz: CC BY-NC-SA 4.0, Carsten Reinhardt, Rhein-Gymnasium Köln. */
var SRL = (function(){
  'use strict';
  var esc = KR.esc, h = KR.h, $ = KR.$, $all = KR.$all;
  var FACES = [['ganz schlecht','M14 30 Q22 22 30 30'],['eher schlecht','M14 29 Q22 25 30 29'],['geht so','M14 27 L30 27'],['eher gut','M14 25 Q22 29 30 25'],['richtig gut','M13 24 Q22 33 31 24']];
  var GRUPPEN = [
    ['neg', ['Es ist laut', 'Jemand stört mich', 'Ich bin müde', 'Ich habe Sorge, dass ich nicht weiterkomme']],
    ['pos', ['Ich bin nicht abgelenkt.', 'Ich bin konzentriert.', 'Ich bin fit.']],
    ['neu', ['Ich fühle mich ok. Nichts Besonderes heute.']]
  ];
  var LUST = ['gar keine', 'wenig', 'geht so', 'Lust', 'große Lust'];
  var SCHWER = ['sehr leicht', 'leicht', 'mittel', 'schwer', 'sehr schwer'];
  var MOT = {
    uninteressant: { h:'Aufgabe uninteressant?', q:['Wie fühle ich mich, wenn ich die Aufgabe erfolgreich erledigt habe?', 'Was könnte ich nach der Lösung der Aufgabe besser? Was wüsste ich Neues?', 'Welche weiteren Vorteile hätte es für mich, wenn ich die Aufgabe löse?'] },
    schwer:        { h:'Aufgabe zu schwer?',      q:['Was genau macht die Aufgabe für mich so schwer?', 'Kann ich die Aufgabe in Teilaufgaben zerlegen?', 'Welche weiteren Vorteile hätte es für mich, wenn ich die Aufgabe löse?'] }
  };
  function art(i){ var r = 'neu'; GRUPPEN.forEach(function(g){ if (g[1].indexOf(i) >= 0) r = g[0]; }); return r; }
  function daten(S){
    var d = S.srl || (S.srl = {});
    if (!d.ablenkung) d.ablenkung = [];
    if (!d.teilziele) d.teilziele = [''];
    if (!d.mot) d.mot = { uninteressant:['','',''], schwer:['','',''] };
    return d;
  }
  function skala(id, v, labels){
    return '<div class="srl-skala" data-k="' + id + '">' + labels.map(function(l, i){ return '<button class="' + (v === i + 1 ? 'on' : '') + '" data-v="' + (i + 1) + '" title="' + esc(l) + '">' + (i + 1) + '</button>'; }).join('') +
      '</div><div class="srl-lbl">' + (v ? esc(labels[v - 1]) : '&nbsp;') + '</div>';
  }
  function feld(f, wert, ph, rows){ return '<textarea class="srl-ta" data-f="' + f + '" rows="' + (rows || 2) + '" maxlength="400" placeholder="' + esc(ph) + '">' + esc(wert || '') + '</textarea>'; }

  /* ---------- Spalten ---------- */
  function emotionen(d){
    var neg = d.ablenkung.some(function(t){ return art(t) === 'neg'; });
    var t = '<section class="srl-sp emo"><img class="srl-ico" src="../assets/srl/emotionen.svg" alt=""><h3>Meine Emotionen steuern</h3><div class="srl-body">' +
      '<div class="srl-q">Wie fühlst du dich gerade?</div><div class="srl-faces">' +
      FACES.map(function(f, i){ return '<button class="' + (d.gefuehl === i + 1 ? 'on' : '') + '" data-gefuehl="' + (i + 1) + '" title="' + f[0] + '" aria-label="' + f[0] + '"><svg viewBox="0 0 44 44"><circle cx="22" cy="22" r="19"/><circle cx="16" cy="18" r="2.2" class="a"/><circle cx="28" cy="18" r="2.2" class="a"/><path d="' + f[1] + '"/></svg></button>'; }).join('') +
      '</div><div class="srl-lbl">' + (d.gefuehl ? FACES[d.gefuehl - 1][0] : '&nbsp;') + '</div>' +
      '<div class="srl-q">Gibt es etwas, was dich ablenkt oder ärgert?</div>' +
      GRUPPEN.map(function(g){ return '<div class="srl-grp ' + g[0] + '">' + g[1].map(function(x){ return '<button class="' + (d.ablenkung.indexOf(x) >= 0 ? 'on' : '') + '" data-abl="' + esc(x) + '">' + esc(x) + '</button>'; }).join('') + '</div>'; }).join('');
    if (neg) t += '<div class="srl-tipp"><b>Aufmerksamkeitssteuerung:</b> Ich lenke meine Aufmerksamkeit <u>während ich arbeite</u> nicht auf das, was mich ärgert oder ablenkt, sondern auf etwas anderes oder Positives.<div class="srl-q">Worauf lenkst du jetzt deine Aufmerksamkeit?</div>' + feld('fokus', d.fokus, 'Ich denke jetzt an …') + '</div>';
    else if (d.gefuehl && d.gefuehl <= 2) t += '<div class="srl-tipp"><b>Situationsauswahl:</b> Ich überlege <u>bevor eine Situation eintritt</u>, wie ich sie positiv für mich verändern kann, z. B. durch Erfahrungen, die ich bereits gemacht habe.<div class="srl-q">Was kannst du heute anders machen, damit es besser läuft?</div>' + feld('vorher', d.vorher, 'Heute …') + '</div>';
    return t + '</div></section>';
  }
  function lernprozess(d, opt){
    var t = '<section class="srl-mitte"><h3>MEIN LERNPROZESS</h3><div class="srl-ziel"><img src="../assets/srl/ziel.svg" alt=""><div><b>Ziel setzen</b><small>(gute Ziele sind: individuell, in Teilziele einteilbar, realistisch, nicht zu leicht)</small></div></div>' +
      feld('ziel', d.ziel, opt.zielPh || 'Mein Ziel: Ich möchte …', 2) +
      '<div class="srl-q">Sehe ich Teilziele?</div><ol class="srl-teil">' +
      d.teilziele.map(function(z, i){ return '<li><input type="text" data-teil="' + i + '" value="' + esc(z) + '" placeholder="' + (i ? 'Weiteres Teilziel …' : 'Mein erstes Teilziel …') + '"></li>'; }).join('') + '</ol>' +
      (d.teilziele.length < 5 ? '<button class="btn ghost srl-plus" data-plus="1">+ weiteres Teilziel</button>' : '') +
      '<div class="srl-zyklus"><span><img src="../assets/srl/strategie.svg" alt="">Lernstrategie anwenden</span><span><img src="../assets/srl/ueberpruefen.svg" alt="">Überprüfen</span><span><img src="../assets/srl/reagieren.svg" alt="">Reagieren</span></div></section>';
    return t;
  }
  function motivation(d, breit){
    var t = '<section class="srl-sp mot"><img class="srl-ico" src="../assets/srl/motivation.svg" alt=""><h3>Meine Motivation steuern</h3><div class="srl-body">' +
      '<div class="srl-q">Wie viel Lust hast du auf die Aufgabe?</div>' + skala('lust', d.lust, LUST) +
      '<div class="srl-q">Wie schwer findest du die Aufgabe?</div>' + skala('schwer', d.schwer, SCHWER);
    var welche = [];
    if (d.lust && d.lust <= 2) welche.push('uninteressant');
    if (d.schwer && d.schwer >= 4) welche.push('schwer');
    welche.forEach(function(k){
      var M = MOT[k], fragen = breit ? [0, 1, 2] : [k === 'schwer' ? 1 : 0];
      t += '<div class="srl-tipp"><b>' + M.h + '</b>' + fragen.map(function(i){ return '<div class="srl-q">' + esc(M.q[i]) + '</div><textarea class="srl-ta" data-mot="' + k + '" data-i="' + i + '" rows="2" maxlength="400">' + esc(d.mot[k][i] || '') + '</textarea>'; }).join('') + '</div>';
    });
    if (d.lust && d.schwer && !welche.length) t += '<div class="srl-ok">Gute Voraussetzungen – los geht’s!</div>';
    return t + '</div></section>';
  }

  /* ---------- Seite im Schritt »Plan« ---------- */
  function seite(sc, S, K){
    var d = daten(S), voll = K.srl === 'voll';
    var w = h('div', {class:'srl ' + (voll ? 'voll' : 'nurmot')});
    sc.appendChild(h('h2', null, 'Mein Lernprozess'));
    sc.appendChild(w);
    function bauen(){
      w.innerHTML = voll ? emotionen(d) + lernprozess(d, K.srlZiel || {}) + motivation(d, false)
        : '<p class="small" style="margin:0 0 8px">' + esc(K.srlHinweis || 'Bevor du loslegst: Wie steht es um deine Motivation?') + '</p>' + motivation(d, true);
      if (window.EDITOR) $all('textarea.srl-ta', w).forEach(function(ta){ var r = h('div', {class:'ed-zeile'}); r.appendChild(EDITOR.knopf(ta, ta.previousElementSibling ? ta.previousElementSibling.textContent : 'Notiz')); ta.parentNode.insertBefore(r, ta.nextSibling); });
    }
    function merken(){ d.am = new Date().toISOString(); KR.speichern(); }
    w.addEventListener('input', function(e){
      var t = e.target;
      if (t.getAttribute('data-f')) d[t.getAttribute('data-f')] = t.value;
      else if (t.getAttribute('data-teil') != null) d.teilziele[+t.getAttribute('data-teil')] = t.value;
      else if (t.getAttribute('data-mot')) d.mot[t.getAttribute('data-mot')][+t.getAttribute('data-i')] = t.value;
      merken();
    });
    w.addEventListener('click', function(e){
      var b = e.target.closest('button'); if (!b) return;
      if (b.getAttribute('data-gefuehl')) d.gefuehl = +b.getAttribute('data-gefuehl');
      else if (b.getAttribute('data-abl')){
        var x = b.getAttribute('data-abl'), p = d.ablenkung.indexOf(x);
        if (p >= 0) d.ablenkung.splice(p, 1);
        else { var a = art(x); d.ablenkung = d.ablenkung.filter(function(y){ return art(y) === a && a !== 'neu'; }); d.ablenkung.push(x); }
      }
      else if (b.closest('.srl-skala')) d[b.closest('.srl-skala').getAttribute('data-k')] = +b.getAttribute('data-v');
      else if (b.getAttribute('data-plus')){ d.teilziele.push(''); merken(); bauen(); var ins = $all('[data-teil]', w); ins[ins.length - 1].focus(); return; }
      else return;
      merken(); bauen();
    });
    bauen();
  }

  /* ---------- Rückblick im Abschluss ---------- */
  function rueckblick(box, S, K){
    var d = daten(S), voll = K.srl === 'voll', tz = d.teilziele.filter(function(z){ return z.trim(); });
    if (!d.stand) d.stand = {};
    var t = '<div class="q"><img src="../assets/srl/reagieren.svg" alt="" style="width:28px;height:28px;vertical-align:middle;margin-right:6px">Nach der Aufgabe – überprüfen</div>';
    if (voll){
      t += '<p class="small" style="margin:0 0 4px">Mein Ziel: ' + (d.ziel ? '»' + esc(d.ziel) + '«' : 'im Plan nicht notiert') + '</p>';
      if (tz.length) t += '<table class="t"><tr><th>Teilziel</th><th style="width:250px">erreicht?</th></tr>' + d.teilziele.map(function(z, i){ if (!z.trim()) return ''; return '<tr><td>' + esc(z) + '</td><td><div class="chips" data-tz="' + i + '">' +
        [['ja','ja'],['teil','teilweise'],['nein','noch nicht']].map(function(o){ return '<button class="chip' + (d.stand[i] === o[0] ? ' on' : '') + '" data-v="' + o[0] + '" style="padding:2px 9px;min-height:32px;font-size:13.5px">' + o[1] + '</button>'; }).join('') + '</div></td></tr>'; }).join('') + '</table>';
    }
    t += '<p class="small" style="margin:10px 0 4px">Habe ich mich genug motiviert oder wie geht es beim nächsten Mal besser?</p><textarea id="srlNach" class="fill" rows="2" maxlength="400"></textarea>';
    box.innerHTML = t;
    $all('[data-tz]', box).forEach(function(c){ c.onclick = function(e){ var b = e.target.closest('button'); if (!b) return; d.stand[c.getAttribute('data-tz')] = b.getAttribute('data-v'); $all('.chip', c).forEach(function(x){ x.classList.toggle('on', x === b); }); KR.speichern(); }; });
    var ta = $('#srlNach', box); ta.value = d.nachher || ''; ta.oninput = function(){ d.nachher = ta.value; KR.speichern(); };
    if (window.EDITOR){ var r = h('div', {class:'ed-zeile'}); r.appendChild(EDITOR.knopf(ta, 'Habe ich mich genug motiviert?')); ta.parentNode.insertBefore(r, ta.nextSibling); }
  }

  /* ---------- Kurzfassung für die Lehrkraft-Ansicht ---------- */
  function kurz(d){
    if (!d) return '';
    var t = [];
    if (d.gefuehl) t.push('Gefühl: ' + FACES[d.gefuehl - 1][0]);
    if (d.ablenkung && d.ablenkung.length) t.push('Ablenkung: ' + d.ablenkung.join(', '));
    if (d.fokus) t.push('Aufmerksamkeit auf: ' + d.fokus);
    if (d.vorher) t.push('Heute anders: ' + d.vorher);
    if (d.ziel) t.push('Ziel: ' + d.ziel);
    var tz = (d.teilziele || []).map(function(z, i){ return z.trim() ? z + (d.stand && d.stand[i] ? ' (' + {ja:'erreicht',teil:'teilweise',nein:'noch nicht'}[d.stand[i]] + ')' : '') : ''; }).filter(String);
    if (tz.length) t.push('Teilziele: ' + tz.join(' · '));
    if (d.lust) t.push('Lust: ' + d.lust + '/5');
    if (d.schwer) t.push('Schwierigkeit: ' + d.schwer + '/5');
    ['uninteressant','schwer'].forEach(function(k){ var a = d.mot && d.mot[k] ? d.mot[k].filter(function(x){ return x && x.trim(); }) : []; if (a.length) t.push(MOT[k].h + ' ' + a.join(' / ')); });
    if (d.nachher) t.push('Rückblick: ' + d.nachher);
    return t.map(function(x){ return '<div>' + esc(x) + '</div>'; }).join('');
  }

  return { seite:seite, rueckblick:rueckblick, kurz:kurz };
})();
