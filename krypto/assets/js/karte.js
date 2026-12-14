/* Ablauf einer Lernkarte (karten/karte.html?n=1 … 9).
   Schritte: Start · (Plan) · Aufgaben · Concept Map · Abschluss.
   SRL bewusst knapp: Plan mit Strategiewahl nur, wo die Stunde Strategien hat; Rückblick auf die Strategie
   im Abschluss; Ich-kann-Ampel, Reihenziel und Teilziele nur zu Beginn (Karte 1) und am Ende der Reihe;
   Seite »Mein Lernprozess« (srl.js) nur in Stunde 6 (ganz) und 9 (Motivation); Concept Map in jeder Stunde.
   Lizenz: CC BY-NC-SA 4.0, Carsten Reinhardt, Rhein-Gymnasium Köln. */
(function(){
  'use strict';
  var esc = KR.esc, h = KR.h, $ = KR.$, $all = KR.$all;
  var n = +(KR.param('n') || 1), K = DATEN.karte(n);
  if (!K){ n = 1; K = DATEN.karte(1); }
  var L = KR.laden(), S = KR.karte(n);
  var STEPS = [];

  STEPS.push({ art:'start', titel:'Start' });
  if (K.start || K.strategien || K.srl) STEPS.push({ art:'plan', titel:'Plan' });
  K.schritte.forEach(function(s, i){ STEPS.push({ art:'aufgabe', titel:s.titel, i:i }); });
  STEPS.push({ art:'cm', titel:'Concept Map' });
  STEPS.push({ art:'ende', titel:'Abschluss' });

  if (!S.zeit) S.zeit = { start:new Date().toISOString() };
  if (!S.schrittZeit) S.schrittZeit = {};
  var cur = Math.min(S.schritt || 0, STEPS.length - 1);

  /* ---------- Rahmen ---------- */
  document.title = 'Stunde ' + n + ': ' + K.titel + ' – Geheim ist geheim?';
  $('#tag').textContent = 'Stunde ' + n;
  $('#titel').textContent = K.titel;
  KR.menu(n);

  function stepNav(){
    var nav = $('#steps'); nav.innerHTML = '';
    STEPS.forEach(function(st, i){
      var klein = document.documentElement.classList.contains('klein');
      // Der Schritt »Concept Map« behält seinen Namen, sobald die Map in dieser Stunde bearbeitet wurde
      var cmFertig = st.art === 'cm' && CM.bearbeitet(n);
      var text = (i === cur || cmFertig) && !klein ? esc(st.titel) + (cmFertig ? ' ✔' : '') : (cmFertig ? 'CM ✔' : String(i + 1));
      var b = h('button', { title:st.titel, 'aria-label':'Schritt ' + (i+1) + ': ' + st.titel }, text);
      if (i === cur) b.className = 'cur'; else if (cmFertig || (S.besucht && S.besucht[i])) b.className = 'done';
      b.onclick = function(){ gehe(i); };
      nav.appendChild(b);
    });
  }
  function gehe(i){
    if (i < 0 || i >= STEPS.length) return;
    if (!S.besucht) S.besucht = {};
    S.besucht[cur] = true;
    cur = i; S.schritt = i;
    if (!S.schrittZeit[i]) S.schrittZeit[i] = Date.now();
    KR.speichern(); zeigen();
  }

  /* ---------- Anzeige ---------- */
  function zeigen(){
    stepNav();
    var main = $('#main'); main.innerHTML = '';
    var st = STEPS[cur];
    if (st.art === 'cm'){ zeigeCM(main); }
    else {
      var sc = h('div', {class:'scroll'}); main.appendChild(sc);
      if (st.art === 'start') zeigeStart(sc);
      if (st.art === 'plan') zeigePlan(sc);
      if (st.art === 'aufgabe') zeigeAufgabe(sc, K.schritte[st.i], st.i);
      if (st.art === 'ende') zeigeEnde(sc);
      KR.fuelleSpaeter(sc);
    }
    fuss();
  }

  function fuss(){
    var bar = $('#bar'); bar.innerHTML = '';
    var zur = h('button', {class:'btn ghost'}, '← Zurück'); zur.disabled = cur === 0; zur.onclick = function(){ gehe(cur - 1); };
    var mid = h('div', {class:'mid'});
    var sid = S.plan && S.plan.strategie;
    if (sid && DATEN.STRATEGIEN[sid]){
      var chip = h('button', {class:'strat', title:'Meine Strategie'}, '<img src="../assets/srl/strategie.svg" alt=""><span>Meine Strategie: ' + esc(DATEN.STRATEGIEN[sid].name) + '</span>');
      chip.onclick = function(){ KR.dialog('<h2><img src="../assets/srl/strategie.svg" alt="">' + esc(DATEN.STRATEGIEN[sid].name) + '</h2><p class="lead">' + esc(DATEN.STRATEGIEN[sid].kurz) + '</p><p class="small">Du kannst deine Strategie im Schritt »Plan« ändern.</p>'); };
      mid.appendChild(chip);
    }
    var hb = h('button', {class:'btn'}, '? Hilfe'); hb.onclick = hilfe; mid.appendChild(hb);
    var wei;
    if (cur < STEPS.length - 1){ wei = h('button', {class:'btn or'}, 'Weiter →'); wei.onclick = function(){ gehe(cur + 1); }; }
    else {
      var nx = DATEN.karte(n + 1);
      wei = h('a', {class:'btn or', href: nx ? 'karte.html?n=' + (n + 1) : 'abschluss.html', style:'display:inline-flex;align-items:center;text-decoration:none'}, nx ? 'Nächstes Thema →' : 'Abschluss der Reihe →');
    }
    bar.appendChild(zur); bar.appendChild(mid); bar.appendChild(wei);
  }

  /* ---------- Start ---------- */
  function zeigeStart(sc){
    sc.innerHTML =
      '<div class="cols w3"><div>' +
      '<h2>' + esc(K.titel) + '</h2>' + K.einstieg + (K.video ? '<div class="video" id="vid"></div>' : '') + '</div><div>' +
      '<div class="box blue"><b>Leitfrage der Stunde</b><p class="lead" style="margin:4px 0 0">' + esc(K.leitfrage) + '</p></div>' +
      '<div class="box"><b>Das lernst du heute</b><ul class="kann">' + K.kann.map(function(k){ return '<li>' + esc(k) + '</li>'; }).join('') + '</ul></div>' +
      '<a class="box sk-start" href="strategiekarte.html?n=' + n + '"><img src="../assets/srl/strategie.svg" alt=""><span><b>Strategiekarte zu diesem Thema</b><br><span class="small">Welche Lernstrategien helfen dir heute?</span></span></a>' +
      '<div class="box"><b>Ablauf</b><ol style="margin:4px 0 0;padding-left:20px">' + STEPS.slice(1).map(function(s){ return '<li>' + esc(s.titel) + '</li>'; }).join('') + '</ol></div>' +
      (rueckmeldung() ? '<div class="box green"><b>Rückmeldung deiner Lehrkraft</b><p style="margin:4px 0 0">' + esc(rueckmeldung()) + '</p></div>' : '') +
      '</div></div>';
    if (K.video) videoPlatz($('#vid'), K.video);
    if (n === 1 && !L.name){
      var box = h('div', {class:'box yellow'}, '<b>Wie heißt du?</b> Der Name steht nur in deiner Lernstand-Datei.<div class="row" style="margin-top:6px"><input type="text" id="nm" placeholder="Vorname Nachname" style="flex:1"><button class="btn deep" id="nmok">Speichern</button></div>');
      sc.querySelector('.cols>div').appendChild(box);
      $('#nmok').onclick = function(){ var v = $('#nm').value.trim(); if (v){ L.name = v; KR.speichern(); box.innerHTML = '<b>Hallo ' + esc(v) + '!</b>'; } };
    }
  }
  /* Video erst nach Klick laden (Zwei-Klick-Lösung, youtube-nocookie) */
  function videoPlatz(el, v){
    var url = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(v.id) + '?start=' + (v.start || 0) + '&autoplay=1&rel=0';
    el.innerHTML = '<div class="video-hinweis"><b>▶ ' + esc(v.titel || 'Video') + '</b>' +
      '<p class="small">Das Video liegt bei YouTube. Erst wenn du auf »Video laden« tippst, wird eine Verbindung zu YouTube (Google) hergestellt.</p>' +
      '<button class="btn or">Video laden</button></div>';
    el.querySelector('button').onclick = function(){
      el.innerHTML = '<iframe src="' + url + '" title="' + esc(v.titel || 'Video') + '" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>';
    };
  }
  function rueckmeldung(){ var r = L.rueckmeldung && L.rueckmeldung[n]; return r ? (r.text || r) : ''; }

  /* ---------- Plan ---------- */
  function zeigePlan(sc){
    if (!S.plan) S.plan = {};
    if (K.srl && window.SRL){ SRL.seite(sc, S, K); return; }
    sc.appendChild(h('h2', null, K.start ? 'Start der Reihe' : 'Mein Plan'));
    if (K.start){
      if (!L.reihe.ampelVorher) L.reihe.ampelVorher = {};
      var t = '<p>Schätze dich zu Beginn der Reihe ein. Am Ende der Reihe schaust du noch einmal darauf.</p><table class="t"><tr><th>Ich kann …</th><th style="width:350px">jetzt</th></tr>';
      DATEN.KANN_REIHE.forEach(function(k, i){ t += '<tr><td>… ' + esc(k) + '</td><td><div class="chips" data-i="' + i + '">' + ampel(L.reihe.ampelVorher[i]) + '</div></td></tr>'; });
      t += '</table>';
      var box = h('div', null, t); sc.appendChild(box);
      $all('.chips', box).forEach(function(c){ c.onclick = function(e){ var b = e.target.closest('button'); if (!b) return; L.reihe.ampelVorher[c.getAttribute('data-i')] = b.getAttribute('data-v'); c.innerHTML = ampel(b.getAttribute('data-v')); KR.speichern(); }; });
      var zt = h('div', {class:'task'}, '<div class="q">Mein persönliches Ziel für diese Reihe</div><p class="small">Ein gutes Ziel ist individuell, in Teilziele einteilbar, realistisch und nicht zu leicht. Beispiel: »Ich will am Ende einen Caesar-Text ohne Schlüssel in unter 10 Minuten knacken können.«</p><textarea id="ziel" class="fill" rows="2"></textarea>');
      sc.appendChild(zt); var ta = $('#ziel'); ta.value = L.reihe.ziel || ''; ta.oninput = function(){ L.reihe.ziel = ta.value; KR.speichern(); };
      editorKnopf(ta, 'Mein persönliches Ziel für diese Reihe');
      if (!L.reihe.teilziele || !L.reihe.teilziele.length) L.reihe.teilziele = [''];
      var tzb = h('div', {class:'task'}); zt.appendChild(tzb);
      (function teile(){
        tzb.innerHTML = '<div class="q">Sehe ich Teilziele?</div><p class="small" style="margin:0 0 6px">Teile dein Ziel in kleinere Schritte. Am Ende der Reihe hakst du sie ab.</p><ol class="srl-teil">' +
          L.reihe.teilziele.map(function(z, i){ return '<li><input type="text" data-i="' + i + '" value="' + esc(z) + '" placeholder="' + (i ? 'Weiteres Teilziel …' : 'Mein erstes Teilziel …') + '"></li>'; }).join('') + '</ol>' +
          (L.reihe.teilziele.length < 5 ? '<button class="btn ghost" id="tzplus">+ weiteres Teilziel</button>' : '');
        $all('input[data-i]', tzb).forEach(function(x){ x.oninput = function(){ L.reihe.teilziele[+x.getAttribute('data-i')] = x.value; KR.speichern(); }; });
        var pl = $('#tzplus', tzb); if (pl) pl.onclick = function(){ L.reihe.teilziele.push(''); KR.speichern(); teile(); var a = $all('input[data-i]', tzb); a[a.length - 1].focus(); };
      })();
      return;
    }
    var vorschlag = letzteRegulation();
    var html = '<div class="task"><div class="q">Wie gehst du vor? Wähle eine Strategie.</div>' +
      (vorschlag ? '<p class="small">Letzte Stunde hast du dir vorgenommen: <b>' + esc(vorschlag) + '</b></p>' : '') + '<div class="chips" id="strat">';
    K.strategien.forEach(function(id){ var s = DATEN.STRATEGIEN[id]; html += '<button class="chip' + (S.plan.strategie === id ? ' on' : '') + '" data-v="' + id + '" style="text-align:left;border-radius:12px;padding:6px 12px"><b>' + esc(s.name) + '</b><br><span style="font-weight:600;font-size:13.5px">' + esc(s.kurz) + '</span></button>'; });
    html += '</div></div>';
    html += '<div class="task"><div class="q">Warum passt diese Strategie zur heutigen Aufgabe?</div><textarea id="warum" class="fill" rows="2"></textarea></div>';
    html += '<div class="task"><div class="q">Wenn ich nicht weiterkomme, dann …</div><div class="chips" id="wenn">' +
      ['frage ich meine Partnerin oder meinen Partner','nutze ich die Tippkarte (Hilfe)','wechsle ich die Strategie','frage ich die Lehrkraft'].map(function(w, i){ return '<button class="chip' + ((S.plan.wenn || []).indexOf(i) >= 0 ? ' on' : '') + '" data-v="' + i + '">' + esc(w) + '</button>'; }).join('') + '</div></div>';
    sc.appendChild(h('div', null, html));
    $('#strat').onclick = function(e){ var b = e.target.closest('button'); if (!b) return; S.plan.strategie = b.getAttribute('data-v'); $all('#strat .chip').forEach(function(x){ x.classList.toggle('on', x === b); }); KR.speichern(); fuss(); };
    var w = $('#warum'); w.value = S.plan.warum || ''; w.oninput = function(){ S.plan.warum = w.value; KR.speichern(); };
    editorKnopf(w, 'Warum passt diese Strategie zur heutigen Aufgabe?');
    $('#wenn').onclick = function(e){ var b = e.target.closest('button'); if (!b) return; var v = +b.getAttribute('data-v'); S.plan.wenn = S.plan.wenn || []; var p = S.plan.wenn.indexOf(v); if (p >= 0) S.plan.wenn.splice(p, 1); else S.plan.wenn.push(v); b.classList.toggle('on'); KR.speichern(); };
  }
  function editorKnopf(ta, titel){ if (!window.EDITOR) return; var r = h('div', {class:'ed-zeile'}); r.appendChild(EDITOR.knopf(ta, titel)); ta.parentNode.insertBefore(r, ta.nextSibling); }
  function ampel(v){
    return [['r','🔴 noch nicht'],['g','🟡 teilweise'],['s','🟢 sicher']].map(function(a){ return '<button class="chip' + (v === a[0] ? ' on' : '') + '" data-v="' + a[0] + '" style="padding:2px 9px;font-size:13.5px;min-height:32px">' + a[1] + '</button>'; }).join('');
  }
  function letzteRegulation(){
    for (var m = n - 1; m >= 1; m--){ var k = L.karten[m]; if (k && k.rueck && k.rueck.weiter){ var s = DATEN.STRATEGIEN[k.plan && k.plan.strategie]; var w = {behalten:'Strategie behalten', anpassen:'Strategie anpassen', tauschen:'Strategie tauschen'}[k.rueck.weiter]; return w + (s ? ' (' + s.name + ')' : '') + (k.rueck.wie ? ': ' + k.rueck.wie : ''); } }
    return '';
  }

  /* ---------- Aufgaben ---------- */
  function zeigeAufgabe(sc, schritt, si){
    sc.appendChild(h('h2', null, esc(schritt.titel)));
    var nr = 0;
    schritt.bloecke.forEach(function(b){
      var el = AUFGABEN.block(b, S, {karte:n, nr: (b.t === 'info' || b.t === 'geheim' || b.t === 'tool' || b.t === 'streifen') ? 0 : (b.t === 'digital' ? nr : ++nr), schrittStart:S.schrittZeit[cur]});
      if (b.t === 'digital') nr += b.bloecke.filter(function(x){ return !/^(info|geheim|tool|streifen)$/.test(x.t); }).length;
      if (el) sc.appendChild(el);
    });
  }

  /* ---------- Concept Map ---------- */
  function zeigeCM(main){
    var alle = [];
    DATEN.KARTEN.forEach(function(k){ if (k.n <= n) k.begriffe.forEach(function(b){ alle.push({text:b, karte:k.n}); }); });
    CM.mount(main, { karte:n, begriffe:alle, neu:K.begriffe, zentrum:DATEN.karte(1).zentrum, frage:K.cmFrage });
  }

  /* ---------- Abschluss ---------- */
  function zeigeEnde(sc){
    sc.appendChild(h('h2', null, 'Abschluss des Themas'));
    var c = h('div', {class:'cols'}); sc.appendChild(c);
    var li = h('div'), re = h('div'); c.appendChild(li); c.appendChild(re);

    // Rückblick auf die Strategie (nur wenn geplant)
    if (K.strategien){
      if (!S.rueck) S.rueck = {};
      var sid = S.plan && S.plan.strategie, sn = sid ? DATEN.STRATEGIEN[sid].name : '';
      var box = h('div', {class:'task'},
        '<div class="q">Meine Strategie' + (sn ? ': ' + esc(sn) : ' (im Plan noch nicht gewählt)') + '</div>' +
        '<p class="small" style="margin:0 0 4px">Hat sie funktioniert?</p><div class="chips" id="rk">' + ch(['ja','teilweise','nein'], S.rueck.wirkung) + '</div>' +
        '<p class="small" style="margin:10px 0 4px">Beim nächsten Mal …</p><div class="chips" id="rw">' + ch([['behalten','behalte ich sie'],['anpassen','passe ich sie an'],['tauschen','tausche ich sie']], S.rueck.weiter) + '</div>' +
        '<p class="small" style="margin:10px 0 4px">Wie genau? (freiwillig)</p><input type="text" id="rwie">');
      li.appendChild(box);
      $('#rk', box).onclick = wahl('wirkung', '#rk'); $('#rw', box).onclick = wahl('weiter', '#rw');
      var wi = $('#rwie', box); wi.value = S.rueck.wie || ''; wi.oninput = function(){ S.rueck.wie = wi.value; KR.speichern(); };
    }
    // Rückblick SRL (Stunde 6 und 9)
    if (K.srl && window.SRL){ var sb = h('div', {class:'task'}); SRL.rueckblick(sb, S, K); li.appendChild(sb); }
    var rechts = (K.strategien || K.srl) ? re : li;
    // Überblick
    var pr = AUFGABEN.pruefStand(K, S), cm = CM.stand(n, K.begriffe);
    var ub = '<div class="box"><b>Dein Stand</b><ul style="margin:6px 0 0;padding-left:20px">' +
      (pr.gesamt ? '<li>Prüfaufgaben gelöst: <b>' + pr.ok + ' von ' + pr.gesamt + '</b></li>' : '') +
      '<li>Concept Map: <b>' + cm.ok + ' von ' + cm.gesamt + '</b> neuen Begriffen verwendet</li>' +
      '<li>Hilfe genutzt: ' + (S.hilfe.length ? S.hilfe.length + '-mal' : 'nein') + '</li></ul></div>';
    ub += '<div class="box"><b>Das hast du heute gelernt</b><ul class="kann">' + K.kann.map(function(k){ return '<li>' + esc(k) + '</li>'; }).join('') + '</ul></div>';
    if (rueckmeldung()) ub += '<div class="box green"><b>Rückmeldung deiner Lehrkraft</b><p style="margin:4px 0 0">' + esc(rueckmeldung()) + '</p></div>';
    rechts.appendChild(h('div', null, ub));
    var fin = h('div', {class:'task' + (S.fertig ? ' ok' : '')});
    function fz(){
      fin.innerHTML = S.fertig ? '<div class="q">✔ Thema abgeschlossen</div><p class="small">Du kannst jederzeit zurückkehren und weiterarbeiten.</p>'
        : '<div class="q">Fertig für heute?</div>' + (cm.ok < cm.gesamt ? '<p class="small">Tipp: Baue vorher noch die neuen Begriffe in deine Concept Map ein.</p>' : '') + '<button class="btn or" id="fertig">Thema abschließen ✔</button>';
      var b = $('#fertig', fin); if (b) b.onclick = function(){ S.fertig = true; S.zeit.ende = new Date().toISOString(); KR.sofort(); fin.className = 'task ok'; fz(); stepNav(); };
    }
    fz(); rechts.appendChild(fin);
  }
  function ch(opts, v){ return opts.map(function(o){ var id = typeof o === 'string' ? o : o[0], lab = typeof o === 'string' ? o : o[1]; return '<button class="chip' + (v === id ? ' on' : '') + '" data-v="' + id + '">' + esc(lab) + '</button>'; }).join(''); }
  function wahl(feld, sel){ return function(e){ var b = e.target.closest('button'); if (!b) return; S.rueck[feld] = b.getAttribute('data-v'); $all(sel + ' .chip').forEach(function(x){ x.classList.toggle('on', x === b); }); KR.speichern(); }; }

  /* ---------- Hilfe in drei Stufen ---------- */
  function hilfe(){
    var st = STEPS[cur], tipps = (st.art === 'aufgabe' && K.tipps && K.tipps[st.i]) || null;
    var gezeigt = 0;
    S.hilfe.forEach(function(x){ if (x.schritt === cur && x.stufe === 2) gezeigt = Math.max(gezeigt, x.tipp || 0); });
    var html = '<h2><img src="../assets/srl/reagieren.svg" alt="">Hilfe holen</h2>' +
      '<div class="stufe"><b class="h">1. Frag deine Partnerin oder deinen Partner</b>Was genau ist die Aufgabe? · Was habe ich schon versucht? · Welche Strategie könnte passen?' +
      '<p class="small" style="margin:6px 0 0">Aufgabe zu schwer? Was genau macht sie schwer? Kann ich sie in Teilaufgaben zerlegen?</p></div>' +
      '<div class="stufe" id="st2"><b class="h">2. Tippkarte</b><div id="tl"></div></div>' +
      '<div class="stufe"><b class="h">3. Lehrkraft fragen</b>Melde dich und zeig, was du schon versucht hast. <button class="btn ghost" id="lk" style="margin-left:8px">Ich habe gefragt</button></div>';
    var d = KR.dialog(html);
    function tl(){
      var box = $('#tl', d.el);
      if (!tipps){ box.innerHTML = '<p class="small" style="margin:0">Für diesen Schritt gibt es keine Tippkarte. Lies die Aufgabe noch einmal Satz für Satz und markiere, was gefragt ist.</p>'; return; }
      var s = '';
      for (var i = 0; i < gezeigt; i++) s += '<p style="margin:4px 0"><b>Tipp ' + (i+1) + ':</b> ' + esc(tipps[i]) + '</p>';
      if (gezeigt < tipps.length) s += '<button class="btn" id="mehr">' + (gezeigt ? 'Nächsten Tipp zeigen' : 'Ersten Tipp zeigen') + '</button>' + (gezeigt ? '<span class="small" style="margin-left:8px">Arbeite erst 3 Minuten mit dem letzten Tipp weiter.</span>' : '');
      box.innerHTML = s;
      var m = $('#mehr', box); if (m) m.onclick = function(){ gezeigt++; S.hilfe.push({schritt:cur, stufe:2, tipp:gezeigt, zeit:new Date().toISOString()}); KR.speichern(); tl(); };
    }
    tl();
    $('#lk', d.el).onclick = function(){ S.hilfe.push({schritt:cur, stufe:3, zeit:new Date().toISOString()}); KR.speichern(); this.textContent = '✔ notiert'; this.disabled = true; };
  }

  if (!S.schrittZeit[cur]) S.schrittZeit[cur] = Date.now();
  KR.speichern();
  zeigen();
  window.addEventListener('kartegroesse', function(){ stepNav(); KR.fuelle($('#main .scroll')); });
})();
