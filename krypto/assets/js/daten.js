/* Inhalte der Lernkarten »Geheim ist geheim?« (UV 9.4, WP Mathematik-Informatik, Klasse 9).
   Lösungen stehen nicht im Klartext hier, sondern nur als Hash: sha256("uv94:" + id + ":" + Antwort).
   Die Antwort wird vorher vereinheitlicht (KR.norm: Großbuchstaben, nur A–Z und 0–9; bei Auswahlen die
   gewählten Schlüssel in der Reihenfolge der Optionen, mit »-« verbunden).
   Lizenz: CC BY-NC-SA 4.0, Carsten Reinhardt, Rhein-Gymnasium Köln. */
var DATEN = (function(){
  'use strict';

  var STRATEGIEN = {
    laenge:      { name:'Länge untersuchen', kurz:'Teiler der Textlänge bestimmen und als Stabdicke testen.' },
    probieren:   { name:'Alle Schlüssel ausprobieren', kurz:'Brute Force: Schlüssel für Schlüssel durchgehen, bis der Text lesbar ist.' },
    erstesWort:  { name:'Nur das erste Wort prüfen', kurz:'Jeden Schlüssel erst am ersten Wort testen – das spart Zeit.' },
    haeufigkeit: { name:'Buchstaben zählen', kurz:'Häufigkeitsanalyse: Der häufigste Buchstabe steht vermutlich für E.' },
    muster:      { name:'Musterwörter suchen', kurz:'Kurze, häufige Wörter wie UND, DER, DIE erkennen und einsetzen.' },
    schrittweise:{ name:'Schritt für Schritt durchspielen', kurz:'Den Algorithmus wie ein Roboter ausführen, ohne mitzudenken.' },
    randfaelle:  { name:'Mit Randfällen testen', kurz:'Besonders Buchstaben am Ende des Alphabets und Leerzeichen prüfen.' }
  };

  /* Ich-kann-Liste der Reihe: Ampel am Anfang (Karte 1) und am Ende (Abschluss) */
  var KANN_REIHE = [
    'Klartext, Geheimtext, Verfahren und Schlüssel unterscheiden.',
    'erklären, wie Skytale und Caesar funktionieren und worin sie sich unterscheiden.',
    'ein Verschlüsselungsverfahren als Algorithmus darstellen.',
    'einen Algorithmus mit sinnvollen Testfällen überprüfen.',
    'einen Geheimtext ohne Schlüssel knacken.',
    'für einen Geheimtext begründet die passende Strategie wählen.',
    'erklären, warum viele Schlüssel allein nicht sicher machen.',
    'erklären, was Ende-zu-Ende-Verschlüsselung schützt und was nicht.',
    'die Stärke eines Passworts berechnen und beurteilen.',
    'ein begründetes Urteil zu einer Streitfrage über Verschlüsselung schreiben.'
  ];

  /* Verbindungswörter der Concept Map */
  var WOERTER = ['ist ein', 'ist ein Beispiel für', 'besteht aus', 'braucht', 'verwendet', 'schützt', 'knackt', 'macht aus', 'gehört zu', 'unterscheidet sich von', 'führt zu', 'hängt ab von'];

  var T = {
    ok: 'Richtig!',
    no: 'Noch nicht richtig. Prüfe deinen Weg noch einmal.'
  };

  var KARTEN = [
  /* ===================================================== Karte 1 */
  { n:1, titel:'Wie bleibt eine Nachricht geheim?', kurz:'Eigene Geheimschrift, Fachbegriffe',
    leitfrage:'Wie kann man eine Nachricht so verschicken, dass nur die richtige Person sie lesen kann?',
    kann:['Ich kann Klartext, Geheimtext, Verfahren und Schlüssel unterscheiden.',
          'Ich kann begründen, warum die Sicherheit im Schlüssel liegen muss und nicht im Verfahren.'],
    einstieg:'<p class="lead">Ihr wollt euch über einen Boten eine Nachricht schicken. Der Bote ist neugierig und liest alles. Nur eure Partnerin oder euer Partner soll die Nachricht verstehen.</p><p>In dieser Stunde erfindet ihr eine eigene Geheimschrift – und versucht, die Geheimschrift eines anderen Paares zu knacken.</p>',
    start:true,
    schritte:[
      { titel:'Verfahren erfinden', bloecke:[
        {t:'text', id:'k1.verfahren', q:'Erfindet zu zweit ein Verfahren, mit dem ihr Nachrichten unleserlich machen könnt. Beschreibt es in Stichpunkten. Zeigt diese Beschreibung niemandem.', rows:4},
        {t:'info', html:'<b>Klartext:</b> <span class="mono">WIR TREFFEN UNS NACH DER SCHULE AM KIOSK</span>'},
        {t:'text', id:'k1.geheimtext', q:'Verschlüsselt den Satz mit eurem Verfahren. Schreibt nur das Ergebnis auf einen Zettel und hier hinein.', mono:true, rows:2}
      ]},
      { titel:'Angriff', bloecke:[
        {t:'info', html:'Tauscht eure Zettel mit einem anderen Paar. Versucht, die fremde Nachricht zu entschlüsseln.'},
        {t:'text', id:'k1.geknackt', q:'Was habt ihr herausbekommen? (Klartext oder Teile davon)', rows:2},
        {t:'text', id:'k1.half', q:'Was hat euch beim Knacken geholfen?', rows:2},
        {t:'text', id:'k1.schwer', q:'Was hat es euch schwer gemacht?', rows:2}
      ]},
      { titel:'Der Bote kennt das Verfahren', bloecke:[
        {t:'info', html:'Stellt euch vor: Der Bote hat eure Beschreibung aus dem ersten Schritt gefunden.'},
        {t:'text', id:'k1.nochgeheim', q:'Ist eure Nachricht dann noch geheim? Begründet.', rows:3},
        {t:'text', id:'k1.aendern', q:'Wie müsstet ihr euer Verfahren ändern, damit es auch dann noch sicher ist, wenn der Bote weiß, wie ihr verschlüsselt?', rows:3}
      ]},
      { titel:'Fachbegriffe', bloecke:[
        {t:'zuord', id:'k1.begriffe', q:'Ordne jedem Fachbegriff seine Bedeutung zu: Tippe erst links einen Begriff an, dann rechts die passende Bedeutung.',
          links:[['kt','Klartext'],['gt','Geheimtext'],['vf','Verfahren'],['sl','Schlüssel']],
          rechts:[['r1','die geheime Zusatzinformation, ohne die man nicht entschlüsseln kann'],['r2','die lesbare, ursprüngliche Nachricht'],['r3','die Vorschrift, nach der verschlüsselt wird'],['r4','die unleserlich gemachte Nachricht']],
          hash:'da16fe2f6f0cb1aa5c23e3eb0b5ee40320c073c8200950b69906b6c78a4cce24'},
        {t:'info', cls:'yellow', html:'<b>Kerckhoffs-Prinzip</b> (Auguste Kerckhoffs, 1883): Ein Verfahren muss auch dann sicher sein, wenn der Angreifer es kennt. Geheim bleiben muss nur der <b>Schlüssel</b>.'}
      ]}
    ],
    tipps:{
      1:['Was sieht man dem Geheimtext an, ohne zu rechnen? Länge, Wortgrenzen, Zeichen …','Vergleicht den Geheimtext mit dem Klartext, den ihr kennt: Wie viele Wörter hat er?','Sucht nach Zeichen, die oft vorkommen, und nach kurzen Wörtern wie UNS oder AM.'],
      3:['Lies jede Bedeutung und frage: Ist das eine Nachricht oder eine Information zum Verschlüsseln?','Zwei der Begriffe sind Nachrichten, zwei sind Werkzeuge.','Der Schlüssel ist das Einzige, was geheim bleiben muss.']
    },
    begriffe:['Klartext','Geheimtext','Verfahren','Schlüssel','Verschlüsseln','Entschlüsseln','Kerckhoffs-Prinzip'],
    zentrum:'Geheimhaltung',
    cmFrage:'Was weißt du schon über Geheimhaltung, Passwörter und Verschlüsselung? Lege die neuen Fachbegriffe ab, ergänze eigene Begriffe (Handy, Messenger, Passwort …) und notiere offene Fragen.'
  },

  /* ===================================================== Karte 2 */
  { n:2, titel:'Die Skytale', kurz:'Verschlüsseln durch Umstellen',
    leitfrage:'Wie kann man eine Skytale-Nachricht ohne den passenden Stab lesen?',
    video:{ id:'EhS2KN1mgVA', start:80, titel:'Video zur Skytale (ab 1:20)' },
    kann:['Ich kann die Skytale als Transpositionsverfahren erklären.',
          'Ich kann den Schlüsselraum der Skytale aus der Textlänge bestimmen.'],
    einstieg:'<p class="lead">Im antiken Sparta (ca. 5. Jahrhundert v. Chr.) wickelte man einen Lederstreifen um einen Holzstab, die <b>Skytale</b>.</p><p>Die Nachricht wurde längs des Stabs geschrieben. Abgewickelt zeigte der Streifen nur Buchstabensalat. Wer einen Stab gleicher Dicke besaß, konnte die Nachricht wieder lesen.</p><p>Wickelt einen Papierstreifen um einen Stift, schreibt eine kurze Nachricht darauf und lasst euren Nachbarn versuchen, sie mit einem anders dicken Stift zu lesen.</p>',
    strategien:['laenge','probieren'],
    schritte:[
      { titel:'Ohne Stab knacken', bloecke:[
        {t:'info', html:'Ein Bote wurde mit einem Papierstreifen abgefangen. Einen Stab hatte er nicht dabei. <b>Ihr erhaltet eine Kopie dieses Streifens.</b>'},
        {t:'streifen', text:'DLNEEUNNRGTFABMRUEOUSGREFIGH', unter:'Der abgefangene Streifen – so liegt er vor euch.'},
        {t:'info', html:'<b>Knackt die Nachricht mit dem Papierstreifen.</b><ul style="margin:6px 0 0;padding-left:20px"><li>Wickelt den Streifen um Stifte unterschiedlicher Dicke (Bleistift, Textmarker, Klebestift …), bis ihr längs des Stifts lesen könnt.</li><li>Oder schneidet den Streifen in gleich lange Stücke, legt sie senkrecht nebeneinander und lest zeilenweise quer.</li></ul>Notiert, wie viele Buchstaben um den Stab passen.'},
        {t:'check', id:'k2.klartext', q:'Wie lautet die Nachricht?', mono:true, hash:'0f46070d7498e1bb171cc508773c4fad4f76acd3509515a0709888dd8c4ac38a'},
        {t:'digital', id:'k2.digital', knopf:'Überprüfe digital', bloecke:[
          {t:'info', html:'Auf dem Bildschirm lässt sich ein Stab nachbauen: Passen um den Stab <i>n</i> Buchstaben, schreibst du den Geheimtext in Spalten mit je <i>n</i> Buchstaben nebeneinander und liest dann zeilenweise. Das Werkzeug macht genau das für dich.'},
          {t:'tool', tool:'skytale', text:'DLNEEUNNRGTFABMRUEOUSGREFIGH'}
        ]}
      ]},
      { titel:'Abkürzung finden', bloecke:[
        {t:'info', html:'Der Geheimtext hat 28 Buchstaben.'},
        {t:'text', id:'k2.n35', q:'Was passiert im Werkzeug bei n = 3 oder n = 5?', rows:2},
        {t:'wahl', id:'k2.teiler', multi:true, q:'Welche Stabdicken n kommen überhaupt infrage? Wähle alle sinnvollen Werte.',
          opts:[['2','2'],['3','3'],['4','4'],['5','5'],['6','6'],['7','7'],['8','8'],['9','9'],['10','10'],['12','12'],['14','14']], hash:'060460b9cdff877fa17a2b8f8dd7005450ede363d06541cbee5954bcbc74c230'},
        {t:'check', id:'k2.versuche', q:'Wie viele Versuche braucht ein Angreifer also höchstens?', hash:'90d943ac109784075d4ce78a975b84ec6572090677c9aa8ae0a09afcfe1f49c8', klein:true},
        {t:'text', id:'k2.sicherheit', q:'Was bedeutet das für die Sicherheit der Skytale?', rows:2}
      ]},
      { titel:'Vergleich', bloecke:[
        {t:'check', id:'k2.e', q:'Wie oft kommt der Buchstabe E im Geheimtext vor?', hash:'70655b9b8637c215f7e99d3a1127dc8d29a3fe2fee508facb5f2566c55425f09', klein:true},
        {t:'text', id:'k2.eklar', q:'Zähle auch im Klartext. Was fällt dir auf?', rows:2},
        {t:'wahl', id:'k2.was', q:'Was passiert bei der Skytale mit den Buchstaben?',
          opts:[['a','Sie werden durch andere Buchstaben ersetzt.'],['b','Sie bleiben dieselben, nur ihre Reihenfolge ändert sich.'],['c','Einige Buchstaben fallen weg.']], hash:'eb00e44fe8bb1528e267ff24daa967105d667dcda544b92dc2231e495507e10a'},
        {t:'check', id:'k2.fachwort', q:'Merke: Ein Verfahren, das nur die Reihenfolge der Buchstaben verändert, nennt man …', hash:['391dbb09adce3b320860d5ff44fdfb46351f534953873c13279dd81d2a5ee3fe','d497325578de5b17161c527acb4b88da5e25ca5a63238cc1aae843bb18375640','416b3dffdf5afc2d24aa54c3e82c68da0469e0e0b68978c879f4c9f0ebdcbd41'], hint:'Das Fachwort beginnt mit »Trans…«.'}
      ]}
    ],
    tipps:{
      0:['Was weißt du sicher über den Streifen? Zähle die Buchstaben.','Probiert nacheinander Stücke mit 2, 3, 4 … Buchstaben. Achtet darauf, ob das letzte Stück voll wird.','Probiert Stücke mit je 4 Buchstaben (bzw. einen Stift, um den genau 4 Buchstaben passen) und lest die erste Zeile.'],
      1:['Wenn in jede Spalte n Buchstaben passen, müssen alle Spalten voll werden.','Für welche Zahlen geht 28 ohne Rest auf?','1 und 28 zählen nicht: Dann ändert sich gar nichts.']
    },
    begriffe:['Skytale','Transposition','Schlüsselraum'],
    cmFrage:'Wie hängt die Skytale mit Verfahren und Schlüssel zusammen? Was ist bei der Skytale der Schlüssel?'
  },

  /* ===================================================== Karte 3 */
  { n:3, titel:'Caesar als Algorithmus', kurz:'Struktogramm, Fehlersuche, Testfälle',
    leitfrage:'Wie beschreibt man ein Verschlüsselungsverfahren so genau, dass ein Roboter es ausführen kann?',
    kann:['Ich kann die Caesar-Verschlüsselung als Algorithmus darstellen.',
          'Ich kann Fehler in Algorithmen durch geeignete Testfälle finden.'],
    einstieg:'<p class="lead">Julius Caesar soll seine Nachrichten verschlüsselt haben, indem er jeden Buchstaben durch den Buchstaben ersetzte, der im Alphabet drei Stellen weiter steht.</p><p>Aus A wird D, aus B wird E, …</p>',
    strategien:['schrittweise','randfaelle'],
    schritte:[
      { titel:'Ausprobieren', bloecke:[
        {t:'tool', tool:'alphabet'},
        {t:'check', id:'k3.xylofon', q:'Verschlüssele das Wort XYLOFON mit der Verschiebung 3.', mono:true, hash:'67cf2e2c66abd07772304258b8f5b6e03f5007fa273735b3c9ffd27b170e450b'},
        {t:'text', id:'k3.problem', q:'Welche Buchstaben machen Schwierigkeiten? Wie hast du das Problem gelöst?', rows:2}
      ]},
      { titel:'Algorithmus formulieren', bloecke:[
        {t:'info', html:'Ein Roboter soll beliebige Nachrichten mit beliebiger Verschiebung <i>k</i> verschlüsseln. Er kennt nur die Nummern der Buchstaben aus der Tabelle (A = 1 … Z = 26).'},
        {t:'info', html:'Eine Handlungsanweisung lässt sich als Diagramm darstellen. Du kannst wählen:<ul style="margin:6px 0 0;padding-left:20px"><li><b>Struktogramm</b>: Bausteine stehen als Kästen untereinander und ineinander.</li><li><b>Programmablaufplan</b>: Formen werden mit Pfeilen verbunden (Rechteck = Anweisung, Raute = Entscheidung, Parallelogramm = Ein-/Ausgabe).</li></ul>Beide kennen <b>Anweisung</b>, <b>Schleife</b> (Schritte werden wiederholt) und <b>Verzweigung</b> (je nach Bedingung »ja« oder »nein«).'},
        {t:'diagramm', id:'k3.stg', q:'Stelle eine genaue Handlungsanweisung als Struktogramm oder als Programmablaufplan dar. Denke an den Übergang von Z nach A und an Leerzeichen.'},
        {t:'text', id:'k3.algo', q:'Notizen oder Handlungsanweisung in nummerierten Schritten (freiwillig)', rows:3, mono:true}
      ]},
      { titel:'Mias Fehler', bloecke:[
        {t:'info', html:'Mia hat folgenden Algorithmus geschrieben:'},
        {t:'geheim', text:'Für jeden Buchstaben der Nachricht:\n  1. Bestimme die Nummer des Buchstabens.\n  2. Addiere die Verschiebung k.\n  3. Wenn die neue Nummer größer als 26 ist,\n     ziehe 25 ab.\n  4. Schreibe den Buchstaben mit der neuen Nummer auf.', code:true},
        {t:'info', html:'Mia hat ihn mit »HALLO« und <i>k</i> = 3 getestet. Das Ergebnis »KDOOR« ist richtig.'},
        {t:'check', id:'k3.mia', q:'Führe Mias Algorithmus genau so aus, wie er dasteht: Was kommt bei »XYZ« mit k = 3 heraus?', mono:true, hash:'3857df72edb5af48e27b1a8d3193231313c119045c3235ec0a868afe8f39cdd8'},
        {t:'text', id:'k3.warum', q:'Warum hat Mias Test mit »HALLO« den Fehler nicht gefunden?', rows:2},
        {t:'wahl', id:'k3.korrektur', q:'Wie muss Schritt 3 richtig lauten?',
          opts:[['a','… ziehe 24 ab.'],['b','… ziehe 26 ab.'],['c','… ziehe 27 ab.'],['d','… teile durch 26.']], hash:'43e8b857c632de17ebcf4cc3502d0e344f931a07ec63d3eef3c4168fa691b80b'},
        {t:'text', id:'k3.testfaelle', q:'Gib drei Testfälle an, mit denen man einen Caesar-Algorithmus gut überprüfen kann. Begründe deine Auswahl.', rows:3}
      ]},
      { titel:'Partnerkorrektur', bloecke:[
        {t:'info', html:'Tauscht eure Algorithmen. Führt den Algorithmus eurer Partnerin oder eures Partners <b>genau so aus, wie er dasteht</b> – wie ein Roboter, der nicht mitdenkt.'},
        {t:'tabelle', id:'k3.tests', q:'Testen', cols:['Eingabe','Verschiebung','Ergebnis laut Algorithmus','Richtig?'],
          zeilen:[['ABC','3'],['XYZ','3'],['HALLO WELT','1'],['ZEBRA','26'],['eigener Testfall','']], frei:[2,3], auswahl:{3:['','ja','nein']}},
        {t:'tabelle', id:'k3.kriterien', q:'Kriterien prüfen', cols:['Kriterium','Bewertung'],
          zeilen:[['Jeder Schritt ist eindeutig.'],['Der Übergang von Z zu A ist richtig gelöst.'],['Leerzeichen und Satzzeichen werden behandelt.'],['Die Verschiebung k ist frei wählbar.'],['Die Darstellung ist übersichtlich.']],
          frei:[1], auswahl:{1:['','erfüllt','teilweise','fehlt']}},
        {t:'text', id:'k3.tipp', q:'Dein Tipp für die Partnerin oder den Partner: »Dein Algorithmus wird besser, wenn …«', rows:2},
        {t:'text', id:'k3.ueberarbeitet', q:'Nach dem Tausch: Welcher Testfall hat dir einen Fehler in deinem eigenen Algorithmus gezeigt? Was hast du geändert?', rows:2}
      ]},
      { titel:'Umkehrung', bloecke:[
        {t:'text', id:'k3.entschl', q:'Wie muss der Algorithmus verändert werden, damit er entschlüsselt?', rows:2},
        {t:'check', id:'k3.umkehr', q:'Eine Nachricht wurde mit k = 3 verschlüsselt. Mit welcher Verschiebung kannst du sie mit dem Verschlüsselungsalgorithmus wieder entschlüsseln?', hash:'1d419991984b52d133c4a68512045a61409c457fc1bf7153c739af18c9278dd8', klein:true}
      ]}
    ],
    tipps:{
      0:['Lies in der Tabelle ab: Welche Nummer hat X? Was ist X + 3?','Nach Z soll das Alphabet wieder von vorne beginnen.','X → A, Y → B. Mach mit L, O, F, O, N weiter.'],
      1:['Was muss für jeden einzelnen Buchstaben passieren? Das gehört in eine Schleife.','Wann muss der Roboter etwas anders machen? Das ist eine Verzweigung, z. B. »Ist das Zeichen ein Leerzeichen?« oder »Ist die neue Nummer größer als 26?«','Schleife »für jedes Zeichen der Nachricht« → darin: Nummer bestimmen, k addieren, Verzweigung »größer als 26?« (ja: 26 abziehen), Buchstaben aufschreiben.'],
      2:['Spiele den Algorithmus wie ein Roboter Schritt für Schritt durch – mit einem Buchstaben vom Ende des Alphabets.','X hat die Nummer 24. Was liefert Mias Algorithmus für 24 + 3? Was müsste herauskommen?','Nach 26 soll wieder 1 kommen: aus 27 wird 1, aus 28 wird 2.'],
      4:['Verschieben im Kreis: 26 Schritte vorwärts ergeben wieder denselben Buchstaben.','3 Schritte vor und dann noch einmal x Schritte vor soll insgesamt 26 ergeben.','3 + x = 26']
    },
    begriffe:['Caesar-Verschlüsselung','Substitution','Algorithmus','Testfall'],
    cmFrage:'Wie unterscheidet sich Caesar von der Skytale? Was ist bei Caesar der Schlüssel?'
  },

  /* ===================================================== Karte 4 */
  { n:4, titel:'Wie sicher ist Caesar?', kurz:'Brute Force, doppelt verschlüsseln',
    leitfrage:'Wie lange braucht ein Angreifer, um eine Caesar-Nachricht ohne Schlüssel zu knacken?',
    kann:['Ich kann einen Brute-Force-Angriff durchführen und den Schlüsselraum bestimmen.',
          'Ich kann begründen, warum doppelte Caesar-Verschlüsselung keine zusätzliche Sicherheit bringt.'],
    einstieg:'<p class="lead">Ein Angreifer hat eine Caesar-Nachricht abgefangen, kennt aber den Schlüssel nicht.</p><p>Bevor du anfängst: Schätze, wie lange du brauchst, um die Nachricht zu knacken.</p>',
    strategien:['probieren','erstesWort'],
    schritte:[
      { titel:'Knacken', bloecke:[
        {t:'zahl', id:'k4.schaetzung', q:'Meine Schätzung: So viele Minuten brauche ich.', einheit:'min', frei:true},
        {t:'geheim', text:'ECPQQAFYVE TDE OPC LWEP MLSYSZQ'},
        {t:'tool', tool:'caesar', text:'ECPQQAFYVE TDE OPC LWEP MLSYSZQ', richtung:'ent'},
        {t:'check', id:'k4.klartext', q:'Wie lautet die Nachricht?', mono:true, hash:'166f72b09249dbc6d28891f07f72c5a9cf1cdee5f106d15f838c8fa86d8df570', stoppuhr:'k4.schaetzung'},
        {t:'check', id:'k4.schluessel', q:'Mit welcher Verschiebung wurde verschlüsselt?', hash:'0cba09620454b1d070e5d0c8a1ce4395f2c4194fe8717bdd2423b679bc6bdbb4', klein:true},
        {t:'check', id:'k4.anzahl', q:'Wie viele verschiedene sinnvolle Verschiebungen gibt es überhaupt?', hash:'81b60544fd59625791e8a0a0017191f25964a1050b351f38562cd9d42921d59e', klein:true},
        {t:'info', cls:'yellow', html:'Das Ausprobieren aller möglichen Schlüssel nennt man <b>Brute-Force-Angriff</b>. Die Menge aller möglichen Schlüssel ist der <b>Schlüsselraum</b>.'}
      ]},
      { titel:'Doppelt hält besser?', bloecke:[
        {t:'info', html:'Leon meint: »Ich verschlüssele erst mit Verschiebung 3 und das Ergebnis dann noch einmal mit Verschiebung 5. Das ist viel sicherer!«'},
        {t:'tool', tool:'caesar', text:'HALLO', richtung:'ver', eingabe:true},
        {t:'check', id:'k4.leon1', q:'HALLO mit Verschiebung 3:', mono:true, hash:'951fd25d65c590b9032ee5ded2c97ecf550a54a4574572e29f34c7bf8a4c5a91'},
        {t:'check', id:'k4.leon2', q:'… und das Ergebnis noch einmal mit Verschiebung 5:', mono:true, hash:'b962ea9ff6f074e3ccb13873ffbd9c98e53bb904422164d0b12ce3a5bd79e9e7'},
        {t:'check', id:'k4.acht', q:'HALLO einmal mit Verschiebung 8:', mono:true, hash:'b6231ea4f9acfba255e1da902623281bd42f3f9738b1190271a9b4f083150e6c'},
        {t:'check', id:'k4.leonversuche', q:'Wie viele Versuche braucht ein Angreifer bei Leons Methode höchstens?', hash:'6030e54c4589fc196e2be65dcd93600ed5a832573f846adb80b41cfa443e3fc5', klein:true},
        {t:'text', id:'k4.leonurteil', q:'Beurteile Leons Behauptung.', rows:2}
      ]},
      { titel:'Besser kombinieren', bloecke:[
        {t:'info', html:'Lea kombiniert anders: erst Skytale, dann Caesar.'},
        {t:'text', id:'k4.lea', q:'Erkläre, warum diese Kombination im Gegensatz zu Leons Idee tatsächlich mehr Arbeit für einen Angreifer bedeutet.', rows:3},
        {t:'check', id:'k4.lea2', q:'Wie viele Versuche braucht ein Angreifer höchstens, wenn es 6 sinnvolle Stabdicken und 25 Verschiebungen gibt?', hash:'f08f675099d7535383a8887a106d7cfd7e32ba005c7d628495cce292922f050e', klein:true},
        {t:'wahl', id:'k4.computer', q:'Ein Computer probiert eine Milliarde Schlüssel pro Sekunde. Wie lange braucht er für alle Caesar-Schlüssel?',
          opts:[['a','etwa 25 Milliardstel Sekunden'],['b','etwa 25 Sekunden'],['c','etwa 25 Minuten'],['d','etwa 25 Stunden']], hash:'54f1e2f249309e353aa034cd439a6399c815f08cc70683168b2abac7e55c6f70'},
        {t:'text', id:'k4.folgerung', q:'Was folgt daraus für ein sicheres Verfahren?', rows:2}
      ]}
    ],
    tipps:{
      0:['Schau zuerst auf ein kurzes Wort: Welche deutschen Wörter mit drei Buchstaben kennst du?','Stelle die Verschiebung so ein, dass das erste Wort lesbar wird. Die anderen Wörter musst du dann nicht mehr einzeln prüfen.','Das dritte Wort OPC könnte »DER« oder »DIE« heißen.'],
      1:['Stelle im Werkzeug die Verschiebung ein und schreibe das Ergebnis ab.','Das Ergebnis von Schritt 1 ist die Eingabe für Schritt 2. Tippe es ins Eingabefeld des Werkzeugs.','Vergleiche dein Ergebnis mit Verschiebung 8. Welche Zahl ist 3 + 5?']
    },
    begriffe:['Brute Force','Angreifer'],
    cmFrage:'Wie hängen Schlüsselraum und Brute Force zusammen? Was knackt eine Brute-Force-Angreiferin?'
  },

  /* ===================================================== Karte 5 */
  { n:5, titel:'Häufigkeitsanalyse', kurz:'Der Text verrät sich selbst',
    leitfrage:'Kann man eine Caesar-Nachricht knacken, ohne alle Schlüssel auszuprobieren?',
    kann:['Ich kann einen Geheimtext mit der Häufigkeitsanalyse knacken.',
          'Ich kann die Grenzen der Häufigkeitsanalyse benennen.'],
    einstieg:'<p class="lead">Ihr kennt den Schlüssel nicht und wollt nicht alle 25 Verschiebungen durchprobieren. Was verrät der Text selbst?</p><p>In deutschen Texten kommen Buchstaben unterschiedlich oft vor:</p><table class="t" style="width:auto"><tr><th>Buchstabe</th><td>E</td><td>N</td><td>I</td><td>S</td><td>R</td><td>A</td><td>T</td></tr><tr><th>Anteil (ca.)</th><td>17 %</td><td>10 %</td><td>8 %</td><td>7 %</td><td>7 %</td><td>7 %</td><td>6 %</td></tr></table>',
    strategien:['haeufigkeit','probieren','muster'],
    schritte:[
      { titel:'Vermutung', bloecke:[
        {t:'text', id:'k5.vermutung', q:'Warum könnte die Tabelle beim Knacken einer Caesar-Nachricht helfen? Formuliere eine Vermutung, bevor du weiterarbeitest.', rows:3}
      ]},
      { titel:'Zählen und knacken', bloecke:[
        {t:'geheim', text:'MRN BLQDUN QJC NRWNW WNDNW LXVYDCNAAJDV KNTXVVNW DWM JUUN\nBLQDNUNARWWNW DWM BLQDNUNA MNA WNDWCNW TUJBBN MDNAONW RQW\nJUB NABCN KNWDCINW MNA BLQUDNBBNU ODNA MNW AJDV URNPC RV\nBNTANCJARJC DWM FRAM WDA JW UNQATAJNOCN JDBPNPNKNW FNA MRNBN\nWJLQARLQC UNBNW TJWW QJC MRN QJNDORPTNRCBJWJUHBN ENABCJWMNW'},
        {t:'info', html:'Zählt zuerst in der Gruppe eine Zeile von Hand mit einer Strichliste. Dann darf das Werkzeug für euch zählen.'},
        {t:'tool', tool:'haeufigkeit', text:'MRN BLQDUN QJC NRWNW WNDNW LXVYDCNAAJDV KNTXVVNW DWM JUUN BLQDNUNARWWNW DWM BLQDNUNA MNA WNDWCNW TUJBBN MDNAONW RQW JUB NABCN KNWDCINW MNA BLQUDNBBNU ODNA MNW AJDV URNPC RV BNTANCJARJC DWM FRAM WDA JW UNQATAJNOCN JDBPNPNKNW FNA MRNBN WJLQARLQC UNBNW TJWW QJC MRN QJNDORPTNRCBJWJUHBN ENABCJWMNW'},
        {t:'check', id:'k5.haeufigster', q:'Welcher Buchstabe ist im Geheimtext am häufigsten?', mono:true, hash:'59b898a6da57c4ded89630e98d5aa9dda1b6bd2c0812b33f34df0f5e607ad521', klein:true},
        {t:'check', id:'k5.schluessel', q:'Welche Verschiebung ergibt sich daraus?', hash:'b267c54379f74d696bb51473fe190c065387472976fa110f9cc5b32a72749dbb', klein:true},
        {t:'tool', tool:'caesar', text:'MRN BLQDUN QJC NRWNW WNDNW LXVYDCNAAJDV KNTXVVNW', richtung:'ent'},
        {t:'check', id:'k5.satz', q:'Entschlüssele den ersten Satz (bis BEKOMMEN).', mono:true, hash:'98a6a5321bf03aa167f7450999d1baa6fe85fd7551829b8f3122fb960e332539'},
        {t:'text', id:'k5.vergleich', q:'Wie viele Versuche hast du gebraucht? Vergleiche mit Brute Force.', rows:2}
      ]},
      { titel:'Grenzen', bloecke:[
        {t:'info', html:'Wende dieselbe Methode auf diese beiden Geheimtexte an:'},
        {t:'geheim', text:'(a) JUUNB TUJA'},
        {t:'tool', tool:'caesar', text:'JUUNB TUJA', richtung:'ent', zaehlen:true},
        {t:'check', id:'k5.a', q:'Klartext (a):', mono:true, hash:'e9a998f8fcbc7b904bc718482393c2340c465cfdcb67b31d8cb71468510cc51d'},
        {t:'geheim', text:'(b) TXVV DV JLQC IDV BYXACYUJCI DWM KARWP MRA MXLQ MJB KDLQ VRC'},
        {t:'tool', tool:'caesar', text:'TXVV DV JLQC IDV BYXACYUJCI DWM KARWP MRA MXLQ MJB KDLQ VRC', richtung:'ent', zaehlen:true},
        {t:'check', id:'k5.b', q:'Klartext (b):', mono:true, hash:'cb5c9c159682d00e54fdca8e6ac710a3042068947090dbcc4417c46130577d00'},
        {t:'text', id:'k5.weg', q:'Hat die Häufigkeitsanalyse funktioniert? Wenn nicht: Wie bist du trotzdem zum Ziel gekommen?', rows:2},
        {t:'text', id:'k5.bedingungen', q:'Formuliere zwei Bedingungen, unter denen die Häufigkeitsanalyse gut funktioniert.', rows:3}
      ]}
    ],
    tipps:{
      1:['Teilt den Text in der Gruppe auf und führt eine Strichliste. Zählt nur Buchstaben.','Welcher Buchstabe ist im Deutschen am häufigsten? Wie viele Stellen liegt euer häufigster Buchstabe im Alphabet davon entfernt?','Im Werkzeug kannst du die deutschen Häufigkeiten verschieben, bis die Balken passen.'],
      2:['Die Häufigkeitsanalyse führt zu Unsinn? Dann prüfe, ob ihre Voraussetzungen erfüllt sind.','Wie lang ist der Text? Muss in jedem deutschen Satz ein E vorkommen?','Bei kurzen Texten: alle Verschiebungen am ersten Wort testen. Bei (b): Suche ein Wort mit drei Buchstaben, das oft vorkommt.']
    },
    begriffe:['Häufigkeitsanalyse','Buchstabenhäufigkeit'],
    cmFrage:'Wie hängt die Häufigkeitsanalyse mit der Caesar-Verschlüsselung zusammen? Wann hilft sie nicht?'
  },

  /* ===================================================== Karte 6 */
  { n:6, titel:'Welche Strategie passt?', kurz:'Metareflexion: Strategien wählen',
    leitfrage:'Viele Schlüssel = sicher? Und welche Strategie passt zu welchem Geheimtext?',
    kann:['Ich kann erklären, warum ein großer Schlüsselraum allein keine Sicherheit garantiert.',
          'Ich kann für einen Geheimtext begründet eine passende Strategie wählen und überprüfen, ob sie gewirkt hat.'],
    einstieg:'<p class="lead">Behauptung: »Mit 400 Quadrillionen Schlüsseln ist meine Geheimschrift unknackbar.«</p><p>Stimmst du zu? Halte deine Meinung fest – am Ende der Stunde schauen wir noch einmal darauf.</p>',
    srl:'voll', srlZiel:{ zielPh:'Mein Ziel: Ich möchte heute … (z. B. drei der vier Texte knacken und für jeden begründen, welche Strategie passt)' },
    schritte:[
      { titel:'Viele Schlüssel = sicher?', bloecke:[
        {t:'wahl', id:'k6.meinung', q:'Meine erste Meinung zur Behauptung:', opts:[['ja','stimme zu'],['teils','teils'],['nein','stimme nicht zu']], frei:true},
        {t:'info', html:'Statt das Alphabet nur zu verschieben, kann man die Buchstaben beliebig vertauschen, z. B. A → Q, B → M, C → X …'},
        {t:'wahl', id:'k6.anzahl', q:'Wie viele Schlüssel gibt es dann? Für A gibt es 26 Möglichkeiten, für B noch 25, …',
          opts:[['a','26 + 25 + 24 + … + 1'],['b','26 · 25 · 24 · … · 1'],['c','26 · 26'],['d','26²⁶']], hash:'5c4c6c61dc68ddabbf9baa72f6c8037e7eb224e9d633889f7794c618ac5e0102'},
        {t:'wahl', id:'k6.leben', q:'Das sind etwa 400 000 000 000 000 000 000 000 000 Schlüssel. Ein Computer probiert eine Milliarde pro Sekunde. Schafft er alle in einem Menschenleben?',
          opts:[['a','Ja, in wenigen Stunden.'],['b','Ja, in etwa 80 Jahren.'],['c','Nein, er bräuchte Milliarden Jahre.']], hash:'691bbd5c1fbb101b8f5adee9ac77590adf2b93b6767d11cb461b98bf522d910e'},
        {t:'text', id:'k6.widerspruch', q:'Trotz dieser riesigen Zahl haben arabische Gelehrte solche Geheimschriften schon vor über 1000 Jahren geknackt. Erkläre den Widerspruch.', rows:3}
      ]},
      { titel:'Planen', bloecke:[
        {t:'info', html:'Du kennst jetzt mehrere Strategien: <b>Länge untersuchen</b>, <b>alle Schlüssel ausprobieren</b>, <b>Buchstaben zählen</b> und <b>Musterwörter suchen</b>. Hier sind vier neue Geheimtexte. Du musst nicht alle vollständig knacken. Wichtiger ist, dass du deine Strategiewahl begründest und überprüfst.'},
        {t:'geheim', text:'Text 1:\nKSF WB RSF DOIGS RSB GQVIZVCT JSFZOSGGH AIGG GWQV JCFVSF WA GSYFSHOFWOH\nOPASZRSB RWSGS FSUSZ UWZH TISF OZZS YZOGGSB RSF AWHHSZGHITS IBR KWFR OP\nRSA BOSQVGHSB ACBHOU GHFSBU YCBHFCZZWSFH KSF GWQV BWQVH ROFOB VOSZH\nSFVOSZH SWBSB SWBHFOU\n\nText 2:\nEIGG MIZILN BYCG\n\nText 3:\nSUEENDACELGTETHSLTERTLSIURME\n\nText 4 (Expertentext):\nBKH HLPAH SYMOLKMOA BKHPHL YLA INLBH JQL JKHWHS ONSBHLA GYOLHS CHPMOLKHZHS\nNSB BHL ZQAH ZLYMOAH PKH NHZHL BKH ZHLCH RN BHE TQHSKC BHL XHKSB XKSC BHS\nZQAHS YZ NSB BKH CHWHOLAHS BHP XHKSBHP RYHOWAHS BKH RHKMOHS BHL SYMOLKMOA\nPKH XYSBHS BKH OYHNXKCPAHS RHKMOHS NSB HLLKHAHS BYSS BKH TNLRHS IQHLAHL\nBHL NSB BKH'},
        {t:'tabelle', id:'k6.plan', q:'Schau dir alle vier Texte an, ohne zu rechnen. Plane für jeden Text.', cols:['Text','Was fällt mir am Text auf?','Meine Strategie','Begründung'],
          zeilen:[['1'],['2'],['3'],['4']], frei:[1,2,3], auswahl:{2:['','Länge untersuchen','Alle Schlüssel ausprobieren','Buchstaben zählen','Musterwörter suchen']}}
      ]},
      { titel:'Knacken', werkstatt:true, bloecke:[
        {t:'info', html:'Wähle mindestens zwei Texte. Nutze die Werkzeuge, die zu deiner Strategie passen.'},
        {t:'tool', tool:'werkstatt', texte:[
          {nr:1, text:'KSF WB RSF DOIGS RSB GQVIZVCT JSFZOSGGH AIGG GWQV JCFVSF WA GSYFSHOFWOH OPASZRSB RWSGS FSUSZ UWZH TISF OZZS YZOGGSB RSF AWHHSZGHITS IBR KWFR OP RSA BOSQVGHSB ACBHOU GHFSBU YCBHFCZZWSFH KSF GWQV BWQVH ROFOB VOSZH SFVOSZH SWBSB SWBHFOU', id:'k6.t1', q:'Die ersten sechs Wörter (bis SCHULHOF):', hash:'3aff5beebf1006ee62e6ff91a23d27d211a6b7c9eb87c49655ec2466d052a139'},
          {nr:2, text:'EIGG MIZILN BYCG', id:'k6.t2', q:'Klartext:', hash:'6a32fb5e5bd93f85212dac602d382a1e097716bea972e4aa15702cefd8c73c86'},
          {nr:3, text:'SUEENDACELGTETHSLTERTLSIURME', id:'k6.t3', q:'Klartext:', hash:'5bfae1d18c5d465c6d47f22d30010843f1a41e8d853a8031329cd9794c03d388'},
          {nr:4, text:'BKH HLPAH SYMOLKMOA BKHPHL YLA INLBH JQL JKHWHS ONSBHLA GYOLHS CHPMOLKHZHS NSB BHL ZQAH ZLYMOAH PKH NHZHL BKH ZHLCH RN BHE TQHSKC BHL XHKSB XKSC BHS ZQAHS YZ NSB BKH CHWHOLAHS BHP XHKSBHP RYHOWAHS BKH RHKMOHS BHL SYMOLKMOA PKH XYSBHS BKH OYHNXKCPAHS RHKMOHS NSB HLLKHAHS BYSS BKH TNLRHS IQHLAHL BHL NSB BKH', id:'k6.t4', q:'Die ersten fünf Wörter:', hash:'fa4e63824ad207c37d8d2f6bf2249a13838a9ab3efe822ff03426ed3f8e3b11a'}
        ]},
        {t:'wahl', id:'k6.halbzeit', q:'Nach 5 Minuten pro Text kurz innehalten: Komme ich mit meiner Strategie voran?', opts:[['ja','ja, weiter so'],['knapp','geht so'],['nein','nein, ich wechsle die Strategie']], frei:true},
        {t:'text', id:'k6.wechsel', q:'Falls du gewechselt hast: Was hat dir gezeigt, dass deine Strategie nicht passt?', rows:2}
      ]},
      { titel:'Auswerten', bloecke:[
        {t:'tabelle', id:'k6.auswertung', q:'Wie ist es gelaufen?', cols:['Text','Hat meine Strategie funktioniert?','Gewechselt zu …','Warum?'],
          zeilen:[['1'],['2'],['3'],['4']], frei:[1,2,3], auswahl:{1:['','ja','teilweise','nein','nicht bearbeitet'],2:['','–','Länge untersuchen','Alle Schlüssel ausprobieren','Buchstaben zählen','Musterwörter suchen']}},
        {t:'text', id:'k6.planung', q:'Bei welchem Text lag deine Planung richtig, bei welchem nicht? Woran lag das?', rows:2},
        {t:'tool', tool:'strategieregeln'},
        {t:'text', id:'k6.text4', q:'Text 4 hat etwa 400 Quadrillionen mögliche Schlüssel. Welche Strategie ist hier ausgeschlossen, welche hilft trotzdem?', rows:2},
        {t:'wahl', id:'k6.meinung2', q:'Und jetzt: »Mit 400 Quadrillionen Schlüsseln ist meine Geheimschrift unknackbar.«', opts:[['ja','stimme zu'],['teils','teils'],['nein','stimme nicht zu']], frei:true}
      ]}
    ],
    tipps:{
      0:['Wähle für A einen Buchstaben, dann für B einen der übrigen …','Wie viele Möglichkeiten bleiben für B, wenn A schon vergeben ist? Wie kombiniert man Möglichkeiten?','Beim Knacken muss man nicht alle Schlüssel ausprobieren. Denk an Karte 5.'],
      1:['Schau zuerst auf die Form des Textes, nicht auf einzelne Buchstaben: Länge, Leerzeichen, Wortlängen.','Ein sehr kurzer Text ist schlecht für die Häufigkeitsanalyse. Ein Text ohne Leerzeichen kann umgestellt sein.','Was bedeutet es, wenn der häufigste Buchstabe ein E ist?'],
      2:['Wenn eine Strategie nach 5 Minuten nichts bringt: wechseln!','Text 3: Zähle die Buchstaben. Ist E häufig? Dann wurde vielleicht nur umgestellt.','Text 4: Suche Wörter aus drei Buchstaben, die oft vorkommen (BKH, BHL, NSB). Trage Vermutungen in die Ersetzungstabelle ein.']
    },
    begriffe:['Strategie','Musterwörter','Buchstabenvertauschung'],
    cmFrage:'Welche Strategie knackt welches Verfahren? Verbinde die Strategien mit Skytale, Caesar und der Buchstabenvertauschung.'
  },

  /* ===================================================== Karte 7 */
  { n:7, titel:'Das Schlüsselproblem', kurz:'Vorhängeschlösser, Ende-zu-Ende, RSA',
    leitfrage:'Wie kommt der Schlüssel sicher zu Ben, wenn der Bote alles mitliest?',
    kann:['Ich kann das Problem der Schlüsselübergabe beschreiben.',
          'Ich kann die Idee der Ende-zu-Ende-Verschlüsselung erklären.',
          'Ich kann mit RSA eine kleine Zahl ver- und entschlüsseln und erklären, warum RSA sicher ist.'],
    einstieg:'<p class="lead">Bei Skytale und Caesar müssen beide Seiten vorher denselben Schlüssel kennen.</p><p>Alina möchte Ben den Caesar-Schlüssel schicken. Sie kann ihn nur über den neugierigen Boten senden.</p>',
    schritte:[
      { titel:'Das Problem', bloecke:[
        {t:'text', id:'k7.problem', q:'Erkläre, warum Alina den Schlüssel nicht einfach verschlüsseln kann.', rows:3}
      ]},
      { titel:'Zwei Schlösser', bloecke:[
        {t:'info', html:'Alina will Ben einen Zettel in einer Box schicken. Die Box hat Ösen für zwei Vorhängeschlösser.<ul><li>Alina hat ein Schloss mit eigenem Schlüssel, Ben hat ein anderes Schloss mit eigenem Schlüssel.</li><li>Schlüssel dürfen <b>niemals</b> verschickt werden.</li><li>Der Bote trägt die Box hin und her und öffnet sie, sobald sie unverschlossen ist.</li></ul>Probiert es zu dritt mit einer echten Box aus – oder hier in der Simulation.'},
        {t:'tool', tool:'schloss', id:'k7.sim'},
        {t:'check', id:'k7.transporte', q:'Wie oft wurde die Box bei eurer Lösung transportiert?', hash:'2267a188a10de9f32bfa3c0f065ca68003178e1ec7a832ac10b70ab36359ecd0', klein:true, hint:'Zähle in deinem Protokoll alle Zeilen »Bote trägt die Box …«. Geht es mit weniger?'}
      ]},
      { titel:'Die Abkürzung', bloecke:[
        {t:'info', html:'Ben hat eine Idee: »Ich verschicke vorab viele <b>offene</b> Schlösser an alle, die mir schreiben wollen. Den Schlüssel behalte ich.«'},
        {t:'check', id:'k7.einmal', q:'Wie oft muss die Box jetzt noch transportiert werden?', hash:'99fc7be0d0634c610d2f4d9aa360520ca40e9e7f6627963dd4369515dd0d3915', klein:true},
        {t:'text', id:'k7.bote', q:'Was kann der Bote mit einem offenen Schloss von Ben anfangen, was nicht?', rows:2},
        {t:'info', cls:'yellow', html:'Bei Messengern heißt Bens offenes Schloss <b>öffentlicher Schlüssel</b>, sein eigener Schlüssel <b>privater Schlüssel</b>. Wird eine Nachricht auf dem Handy des Absenders verschlossen und erst auf dem Handy des Empfängers geöffnet, spricht man von <b>Ende-zu-Ende-Verschlüsselung</b>.'},
        {t:'text', id:'k7.anbieter', q:'Der Messenger-Anbieter leitet die Nachrichten weiter, wie der Bote. Erkläre mit dem Bild der Schlösser, warum er die Inhalte nicht lesen kann.', rows:3}
      ]},
      { titel:'Schlösser aus Zahlen', bloecke:[
        {t:'info', html:'1977 fanden Rivest, Shamir und Adleman einen Weg, Bens offenes Schloss mit <b>Zahlen</b> zu bauen. Das Verfahren heißt nach ihnen <b>RSA</b>.<ul style="margin:6px 0 0;padding-left:20px"><li>Buchstaben werden zu Zahlen: A = 1, B = 2, … , Z = 26.</li><li>Bens <b>öffentlicher Schlüssel</b> (das offene Schloss): <b>3 und 33</b>. Den darf jeder kennen.</li><li>Bens <b>privater Schlüssel</b>: <b>7 und 33</b>. Den kennt nur Ben.</li></ul>'},
        {t:'info', cls:'yellow', html:'<b>Verschlüsseln:</b> Zahl hoch 3 rechnen, dann durch 33 teilen. Der <b>Rest</b> ist der Geheimtext.<br><b>Entschlüsseln:</b> Geheimzahl hoch 7 rechnen, dann durch 33 teilen. Der <b>Rest</b> ist wieder die ursprüngliche Zahl.<br><span class="small">Beispiel Rest: 40 : 33 = 1 Rest 7.</span>'},
        {t:'check', id:'k7.rsa1', q:'Alina will Ben den Buchstaben D (= 4) schicken. Rechne von Hand: 4 hoch 3 = ? Welcher Rest bleibt beim Teilen durch 33?', klein:true, hash:'9e1d3a531e43099a84810b1364d9cbd349b49117e57cbb97e1a40589378b2bc4', hint:'4 · 4 · 4 = 64. Wie oft passt 33 in 64, und was bleibt übrig?'},
        {t:'tool', tool:'rsa'},
        {t:'check', id:'k7.rsa2', q:'Ben erhält die Geheimzahl 17. Entschlüssle sie mit dem Rechner. Welcher Buchstabe war es?', klein:true, hash:['16cd2832294a3c502252ae962d68113c6a570b22f89b0d4e12dfff4f5a207533','dffaf5030879f48068a4a1bd78d5dc10112cee2350043b32e5f263b3b5c9afa7'], hint:'Gib 17 ein und wähle Bens privaten Schlüssel (hoch 7). Das Ergebnis ist eine Zahl von 1 bis 26.'},
        {t:'text', id:'k7.rsabote', q:'Der Bote fängt Alinas Geheimzahl ab und kennt Bens öffentlichen Schlüssel (3 und 33). Mit hoch 3 kommt er nicht zurück zum Klartext. Wie könnte er bei einzelnen Buchstaben trotzdem herausfinden, was Alina geschickt hat? Denk an Karte 4.', rows:3}
      ]},
      { titel:'Den privaten Schlüssel knacken?', bloecke:[
        {t:'info', html:'Ben hat seine Schlüssel aus zwei <b>Primzahlen</b> gebaut: Ihr Produkt ist die 33. Wer diese beiden Primzahlen kennt, kann daraus den privaten Schlüssel 7 ausrechnen. Der Bote kennt aber nur die 33.'},
        {t:'wahl', id:'k7.prim', multi:true, q:'In welche zwei Primzahlen lässt sich 33 zerlegen?', opts:[['2','2'],['3','3'],['5','5'],['7','7'],['11','11'],['13','13']], hash:'27a63a528fe08d7d37666ff1d8dbe56d64c91a929502a9f4e8f9705689760423'},
        {t:'info', html:'Bei echtem RSA ist die Zahl, die bei uns 33 heißt, das Produkt zweier Primzahlen mit je etwa 300 Stellen. Sie hat über 600 Stellen. Zwei solche Primzahlen <b>multiplizieren</b> kann ein Computer in Sekundenbruchteilen. Die Zahl wieder in ihre Primzahlen <b>zerlegen</b> schafft nach heutigem Wissen kein Computer in absehbarer Zeit.'},
        {t:'text', id:'k7.rsasicher', q:'Erkläre, warum RSA sicher ist, obwohl der öffentliche Schlüssel für alle sichtbar ist. Verwende die Wörter Primzahlen, multiplizieren und zerlegen.', rows:3},
        {t:'info', cls:'yellow', html:'<b>Merke:</b> RSA ist ein Verfahren mit <b>öffentlichem und privatem Schlüssel</b>. Verschließen kann jeder, öffnen nur, wer den privaten Schlüssel hat. Die Sicherheit beruht auf einer Rechnung, die in eine Richtung leicht und in die andere sehr schwer ist. Messenger nutzen heute dieselbe Grundidee, rechnen aber mit anderen Verfahren.'}
      ]}
    ],
    tipps:{
      1:['Was darf der Bote nie in die Hände bekommen?','Eine Box darf zwei Schlösser gleichzeitig tragen. Die Box darf mehrmals hin- und hergehen.','Alina schließt ab und schickt. Ben hängt sein Schloss dazu und schickt zurück. Und dann?'],
      2:['Wer hängt das Schloss an, wer öffnet es?','Alina hat Bens offenes Schloss schon. Was macht sie damit?','Schließen kann jeder, öffnen nur, wer den Schlüssel hat.'],
      3:['Rest beim Teilen: Wie viel bleibt übrig, wenn du so oft wie möglich 33 abziehst?','64 − 33 = 31. Passt 33 noch einmal hinein?','Zum Entschlüsseln brauchst du »hoch 7«. Die Zahl 8 ist der Buchstabe H.'],
      4:['Eine Primzahl ist nur durch 1 und sich selbst teilbar.','Teile 33 nacheinander durch 2, 3, 5 … Wann geht es ohne Rest?','33 = 3 · 11.']
    },
    begriffe:['Schlüsselaustausch','öffentlicher Schlüssel','privater Schlüssel','Ende-zu-Ende-Verschlüsselung','RSA','Primzahlen'],
    cmFrage:'Wie hängen öffentlicher und privater Schlüssel mit Verschlüsseln und Entschlüsseln zusammen? Wo passt RSA hinein, und welche Rolle spielen die Primzahlen?'
  },

  /* ===================================================== Karte 8 */
  { n:8, titel:'Privatsphäre heute', kurz:'Metadaten, Passwörter',
    leitfrage:'Was weiß ein Anbieter über mich, obwohl meine Chats verschlüsselt sind – und wie sicher ist mein Passwort?',
    kann:['Ich kann Inhaltsdaten und Metadaten unterscheiden.',
          'Ich kann die Stärke von Passwörtern berechnen und beurteilen.'],
    einstieg:'<p class="lead">»Nachrichten sind Ende-zu-Ende-verschlüsselt.« Diese Meldung kennst du aus Messengern.</p><p>Was weiß der Anbieter trotzdem über dich?</p>',
    schritte:[
      { titel:'Metadaten', bloecke:[
        {t:'info', html:'Die Chats von Jonas sind Ende-zu-Ende-verschlüsselt. Der Anbieter kann die Inhalte nicht lesen. Er speichert aber, <b>wer wann mit wem</b> kommuniziert (Metadaten). Ein Auszug aus einer Woche:'},
        {t:'tool', tool:'metadaten'},
        {t:'tabelle', id:'k8.vermutungen', q:'Notiere mindestens fünf Vermutungen über Jonas, die man nur aus dieser Tabelle ziehen kann.', cols:['Vermutung','Gestützt auf Zeile(n)'],
          zeilen:[[''],[''],[''],[''],['']], frei:[0,1]},
        {t:'text', id:'k8.unangenehm', q:'Welche Vermutungen wären Jonas unangenehm, wenn Fremde sie kennen würden? Begründe.', rows:2},
        {t:'text', id:'k8.stimmtnicht', q:'Erkläre, warum die Aussage »Meine Chats sind verschlüsselt, also weiß niemand etwas über mich« nicht stimmt. Nutze, was du in UV 9.3 über den digitalen Fußabdruck gelernt hast.', rows:3}
      ]},
      { titel:'Passwörter', bloecke:[
        {t:'info', html:'Ein Angreifer hat eine verschlüsselte Passwortdatei erbeutet und probiert <b>10 Milliarden</b> Passwörter pro Sekunde aus.'},
        {t:'wahl', id:'k8.vorhersage', q:'Vorhersage ohne Rechnen: Welches Passwort ist am sichersten?',
          opts:[['a','(a) 6 Kleinbuchstaben'],['b','(b) 8 Zeichen aus Klein-, Großbuchstaben und Ziffern'],['c','(c) 12 Zeichen aus Klein-, Großbuchstaben und Ziffern']], frei:true},
        {t:'tool', tool:'passwort', id:'k8.rechnung'},
        {t:'text', id:'k8.laenge', q:'Was bringt mehr Sicherheit: ein Zeichen mehr Länge oder mehr Zeichenarten? Begründe mit deinen Zahlen.', rows:2},
        {t:'text', id:'k8.sommer', q:'Das Passwort »Sommer2026!« hat 11 Zeichen. Erkläre, warum es trotzdem schnell geknackt werden könnte.', rows:2},
        {t:'text', id:'k8.regel', q:'Formuliere eine eigene Regel für gute Passwörter und begründe sie.', rows:2}
      ]}
    ],
    tipps:{
      0:['Lies die Tabelle Zeile für Zeile: Wann? Mit wem? Wo?','Achte auf Uhrzeiten, die sich wiederholen, und auf ungewöhnliche Kontakte.','Beispiele: Wer ist Lena für Jonas? Was ist am Donnerstag um 10:05 Uhr passiert?'],
      1:['Für jede Stelle des Passworts gibt es so viele Möglichkeiten, wie es Zeichen gibt.','Die Möglichkeiten für alle Stellen werden multipliziert: Zeichenvorrat hoch Länge.','Zeit = Anzahl der Möglichkeiten : 10 000 000 000 Sekunden. Rechne dann in Stunden oder Jahre um.']
    },
    begriffe:['Metadaten','Inhaltsdaten','Passwort','Privatsphäre'],
    cmFrage:'Was schützt Ende-zu-Ende-Verschlüsselung, was nicht? Wo passen Metadaten und Passwörter in deine Map?'
  },

  /* ===================================================== Karte 9 */
  { n:9, titel:'Ein Generalschlüssel?', kurz:'Urteil mit Fachargumenten',
    leitfrage:'Sollen Behörden einen Generalschlüssel für verschlüsselte Chats bekommen?',
    kann:['Ich kann ein begründetes Urteil mit Fachargumenten aus der Reihe formulieren.'],
    einstieg:'<p class="lead">In einem Land wird diskutiert, ob Messenger-Anbieter einen Generalschlüssel einbauen müssen.</p><p>Mit ihm könnten Polizei und Geheimdienste bei Verdacht auf schwere Straftaten verschlüsselte Chats mitlesen. Befürworter verweisen auf Ermittlungen gegen Kriminelle, die Messenger nutzen. Kritiker warnen vor Risiken für alle Nutzerinnen und Nutzer.</p>',
    srl:'motivation', srlHinweis:'Heute schreibst du ein begründetes Urteil. Bevor du loslegst: Wie steht es um deine Motivation?',
    schritte:[
      { titel:'Argumente sammeln', bloecke:[
        {t:'tabelle', id:'k9.argumente', q:'Sammle Argumente dafür und dagegen. Jedes Argument soll sich auf etwas stützen, das du in dieser Reihe gelernt hast.', cols:['Argument','dafür / dagegen','Fachlicher Bezug'],
          zeilen:[[''],[''],[''],[''],['']], frei:[0,1,2], auswahl:{1:['','dafür','dagegen'],2:['','Schlüsselproblem','Brute Force','Schlüsselraum','Kerckhoffs-Prinzip','Metadaten','Ende-zu-Ende-Verschlüsselung','Passwörter','anderer']}},
        {t:'info', cls:'blue', html:'<b>Denkanstöße</b><ul><li>Bens Schloss aus Karte 7 hätte nun einen zweiten Schlüssel. Wer könnte diesen Schlüssel stehlen, kopieren oder missbrauchen?</li><li>Was wüssten Ermittler schon allein aus den Metadaten (Karte 8)?</li><li>Kriminelle könnten auf einen eigenen Messenger ohne Generalschlüssel ausweichen. Wen würde der Generalschlüssel dann noch betreffen?</li><li>Gibt es Situationen, in denen schnelles Mitlesen Leben retten könnte?</li></ul>'}
      ]},
      { titel:'Position beziehen', bloecke:[
        {t:'skala', id:'k9.position', q:'Stelle dich auf die Positionslinie – im Raum und hier.', links:'voll dagegen', rechts:'voll dafür'},
        {t:'text', id:'k9.staerkstes', q:'Mein stärkstes Argument für diesen Platz:', rows:2},
        {t:'text', id:'k9.gegenseite', q:'Das stärkste Argument der Gegenseite, das ich gehört habe:', rows:2}
      ]},
      { titel:'Urteil schreiben', bloecke:[
        {t:'info', html:'Schreibe ein begründetes Urteil (ca. 8–10 Sätze): 1. deine Position in einem Satz, 2. zwei Argumente mit fachlicher Begründung, 3. das stärkste Gegenargument und warum es dich nicht umstimmt (oder doch teilweise), 4. ein Fazit, das die Leitfrage »Geheim ist geheim?« aufgreift.'},
        {t:'text', id:'k9.urteil', q:'Mein Urteil', rows:12},
        {t:'tabelle', id:'k9.check', q:'Prüfe dein Urteil, bevor du es abgibst.', cols:['Kriterium','erfüllt?'],
          zeilen:[['Meine Position steht klar in einem Satz am Anfang.'],['Ich nenne mindestens zwei Argumente.'],['Jedes Argument stützt sich auf einen Fachbegriff der Reihe.'],['Ich nenne das stärkste Gegenargument und gehe darauf ein.'],['Mein Fazit greift die Leitfrage auf.'],['Ich verwende Fachsprache korrekt.']],
          frei:[1], auswahl:{1:['','ja','teilweise','noch nicht']}}
      ]}
    ],
    tipps:{
      0:['Geh die Karten 1 bis 8 im Menü durch: Welcher Fachbegriff passt zu diesem Streit?','Ein Fachargument sagt nicht nur »finde ich gut«, sondern erklärt mit einem Begriff, warum.','Beispiel: »Ein Generalschlüssel ist ein zusätzlicher Schlüssel. Nach dem Kerckhoffs-Prinzip hängt die ganze Sicherheit am Schlüssel …«']
    },
    begriffe:['Generalschlüssel','Urteil'],
    cmFrage:'Verbinde den Generalschlüssel mit den Begriffen, auf die sich deine Argumente stützen.'
  }
  ];

  return { KARTEN:KARTEN, STRATEGIEN:STRATEGIEN, KANN_REIHE:KANN_REIHE, WOERTER:WOERTER, T:T,
    karte:function(n){ for (var i = 0; i < KARTEN.length; i++) if (KARTEN[i].n === +n) return KARTEN[i]; return null; } };
})();
