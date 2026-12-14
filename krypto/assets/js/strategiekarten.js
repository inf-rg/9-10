/* Strategiekarten: zu jedem Thema die Lernstrategien, die die Aufgaben verlangen
   (Grundlage: Abschnitt »Lernstrategien in den Aufgaben« der Reihenplanung).
   Arten: knacken = fachliche Strategie, denken = Elaboration, ordnen = Organisation,
          steuern = metakognitiv (planen, überwachen, regulieren, bewerten), team = Hilfe und Zusammenarbeit.
   Lizenz: CC BY-NC-SA 4.0, Carsten Reinhardt, Rhein-Gymnasium Köln. */
var STRATEGIEKARTEN = (function(){
  'use strict';
  var ARTEN = {
    knacken:{ name:'Knacken & Prüfen', farbe:'#12355b' },
    denken: { name:'Weiterdenken',     farbe:'#7a3e9d' },
    ordnen: { name:'Ordnen',           farbe:'#2f7a4b' },
    steuern:{ name:'Mich steuern',     farbe:'#c45f0c' },
    team:   { name:'Hilfe & Team',     farbe:'#215968' }
  };
  /* je Karte: id, art, name, wie (so geht's), hilft (wann sie passt), bsp (Beispiel aus der Stunde) */
  var K = {
    1: { leit:'Erst untersuchen, dann behaupten: Was verrät ein Geheimtext – und was weiß der Angreifer?', karten:[
      { id:'merkmale', art:'knacken', name:'Text nach Merkmalen untersuchen', wie:'Schau dir den Geheimtext genau an: Wie lang ist er? Gibt es Wortgrenzen? Welche Zeichen kommen oft vor? Gibt es Zeichen, die nicht in das Alphabet passen?', hilft:'Hilft, wenn du nicht weißt, wo du anfangen sollst.', bsp:'Angriff auf das Verfahren eines anderen Paars' },
      { id:'angreifer', art:'denken', name:'Die Brille des Angreifers aufsetzen', wie:'Frag dich: Was weiß der Bote? Was kann er ausprobieren? Was müsste er wissen, um die Nachricht zu lesen?', hilft:'Hilft, wenn du prüfen willst, ob ein Verfahren wirklich sicher ist.', bsp:'»Der Bote kennt das Verfahren«' },
      { id:'abgrenzen', art:'ordnen', name:'Begriffe mit Beispielen abgrenzen', wie:'Nenne zu jedem Fachbegriff ein Beispiel aus deinem eigenen Verfahren. Stelle ähnliche Begriffe gegenüber: Klartext – Geheimtext, Verfahren – Schlüssel.', hilft:'Hilft, wenn sich Begriffe ähnlich anhören.', bsp:'Fachbegriffe zuordnen' },
      { id:'vorwissen', art:'ordnen', name:'Vorwissen sammeln und vernetzen', wie:'Schreibe in die Concept Map, was du schon weißt, und verbinde es. Notiere offene Fragen als eigene Karten.', hilft:'Hilft am Anfang eines neuen Themas.', bsp:'Concept Map »Was weiß ich schon?«' },
      { id:'ziel', art:'steuern', name:'Ziel mit Teilzielen setzen', wie:'Formuliere ein Ziel, das zu dir passt, realistisch und nicht zu leicht ist. Teile es in kleine Schritte, die du abhaken kannst.', hilft:'Hilft, damit du am Ende siehst, was du geschafft hast.', bsp:'Start der Reihe' }
    ]},
    2: { leit:'Nicht wild raten: Wer die Länge kennt, muss nur wenige Stabdicken probieren.', karten:[
      { id:'laenge', art:'knacken', name:'Länge untersuchen', wie:'Zähle die Buchstaben. Bestimme alle Teiler der Länge. Nur diese Zahlen kommen als Stabdicke in Frage.', hilft:'Hilft, wenn die Buchstaben nur umgestellt wurden (Transposition).', bsp:'28 Buchstaben → n = 2, 4, 7 oder 14' },
      { id:'systematisch', art:'knacken', name:'Systematisch ausprobieren', wie:'Probiere die Möglichkeiten der Reihe nach: n = 2, 3, 4 … Lass keine aus und notiere, was jeweils herauskommt.', hilft:'Hilft, wenn es nur wenige Möglichkeiten gibt.', bsp:'Papierstreifen um verschieden dicke Stifte wickeln' },
      { id:'verallgemeinern', art:'denken', name:'Vom Einzelfall verallgemeinern', wie:'Wenn etwas geklappt hat, frag: Gilt das immer? Warum? Formuliere eine Regel, die auch für andere Texte gilt.', hilft:'Hilft, beim nächsten Text Zeit zu sparen.', bsp:'»Nur Teiler der Länge kommen in Frage.«' },
      { id:'vergleichen', art:'denken', name:'Zählen und vergleichen', wie:'Vergleiche Klartext und Geheimtext: Kommen dieselben Buchstaben gleich oft vor? Dann wurde nur umgestellt, nicht ersetzt.', hilft:'Hilft, ein unbekanntes Verfahren einzuordnen.', bsp:'E im Geheimtext und im Klartext zählen' }
    ]},
    3: { leit:'Ein Roboter denkt nicht mit: Jeder Schritt muss eindeutig sein – und getestet werden.', karten:[
      { id:'zerlegen', art:'knacken', name:'In Teilschritte zerlegen', wie:'Jeder Schritt macht genau eine Sache. Frag: Was wird wiederholt (Schleife)? Wo muss entschieden werden (Verzweigung)?', hilft:'Hilft, wenn eine Aufgabe zu groß wirkt.', bsp:'Caesar als Struktogramm oder Programmablaufplan' },
      { id:'roboter', art:'knacken', name:'Wie ein Roboter durchspielen', wie:'Führe den Algorithmus genau so aus, wie er dasteht – ohne mitzudenken. Schreibe jedes Zwischenergebnis auf.', hilft:'Hilft, Fehler in einem Algorithmus zu finden.', bsp:'Mias Algorithmus mit XYZ ausführen' },
      { id:'randfaelle', art:'knacken', name:'Mit Randfällen testen', wie:'Teste nicht nur »normale« Eingaben, sondern auch die Ränder: X, Y, Z, Leerzeichen, k = 26.', hilft:'Hilft, wenn ein Test mit HALLO klappt, du dir aber nicht sicher bist.', bsp:'Mias Test mit HALLO fand den Fehler nicht' },
      { id:'feedback', art:'team', name:'Mit Kriterien Feedback geben', wie:'Prüfe die Arbeit anderer mit einer Kriterienliste. Formuliere einen Tipp: »Dein Algorithmus wird besser, wenn …«. Nutze das Feedback für deine eigene Überarbeitung.', hilft:'Hilft, wenn du deine eigenen Fehler nicht mehr siehst.', bsp:'Partnerkorrektur' }
    ]},
    4: { leit:'Wenige Schlüssel? Dann ausprobieren – aber geschickt.', karten:[
      { id:'probieren', art:'knacken', name:'Alle Schlüssel ausprobieren (Brute Force)', wie:'Gehe alle möglichen Schlüssel der Reihe nach durch, bis der Text lesbar wird.', hilft:'Hilft, wenn es nur wenige Schlüssel gibt, z. B. 25 bei Caesar.', bsp:'Caesar-Text ohne Schlüssel knacken' },
      { id:'erstesWort', art:'knacken', name:'Nur das erste Wort prüfen', wie:'Teste jeden Schlüssel zuerst nur am ersten Wort. Erst wenn es sinnvoll aussieht, entschlüsselst du den ganzen Text.', hilft:'Hilft, Zeit zu sparen.', bsp:'25 Versuche in wenigen Minuten' },
      { id:'schaetzen', art:'steuern', name:'Erst schätzen, dann messen', wie:'Schreibe vorher auf, wie lange du brauchen wirst. Vergleiche danach mit der echten Zeit. Was lernst du über deine Einschätzung?', hilft:'Hilft, die eigene Arbeit besser zu planen.', bsp:'Wie lange dauert Brute Force bei Caesar?' },
      { id:'behauptung', art:'denken', name:'Eine Behauptung testen', wie:'Prüfe eine Behauptung an einem Beispiel. Stimmt sie nicht, such den Grund und formuliere die allgemeine Regel.', hilft:'Hilft, wenn etwas einleuchtend klingt, aber nicht bewiesen ist.', bsp:'»Doppelt hält besser?« – 3 + 5 = 8' }
    ]},
    5: { leit:'Viele Schlüssel? Dann verrät der Text sich selbst.', karten:[
      { id:'vermutung', art:'denken', name:'Vorher eine Vermutung aufschreiben', wie:'Bevor du anfängst: Was glaubst du, wird herauskommen? Prüfe danach, ob du recht hattest.', hilft:'Hilft, aufmerksamer zu arbeiten.', bsp:'Welcher Buchstabe ist im Deutschen am häufigsten?' },
      { id:'haeufigkeit', art:'knacken', name:'Buchstaben zählen (Häufigkeitsanalyse)', wie:'Zähle, wie oft jeder Buchstabe vorkommt. Der häufigste steht vermutlich für E. Prüfe mit dem zweithäufigsten (N) nach.', hilft:'Hilft bei langen Texten, in denen Buchstaben ersetzt wurden.', bsp:'Häufigstes Zeichen N → Schlüssel 9' },
      { id:'muster', art:'knacken', name:'Musterwörter suchen', wie:'Suche kurze, häufige Wörter wie UND, DER, DIE, DAS oder doppelte Buchstaben. Setze sie probeweise ein.', hilft:'Hilft bei kurzen Texten mit Leerzeichen.', bsp:'Kurze Texte, bei denen Zählen nicht reicht' },
      { id:'arbeitsteilig', art:'team', name:'Arbeitsteilig zählen', wie:'Teilt den Text auf, jeder zählt einen Teil. Addiert die Ergebnisse und prüft gemeinsam.', hilft:'Hilft bei langen Texten und wenig Zeit.', bsp:'Zählen und knacken' },
      { id:'wechseln', art:'steuern', name:'Grenzen erkennen und wechseln', wie:'Klappt die Strategie nicht, frag: Warum? Ist der Text zu kurz? Dann wechsle zu Brute Force oder Musterwörtern.', hilft:'Hilft, wenn du festhängst.', bsp:'Grenzen der Häufigkeitsanalyse' }
    ]},
    6: { leit:'Erst hinschauen, dann wählen: Die passende Strategie hängt vom Text ab.', karten:[
      { id:'hinschauen', art:'steuern', name:'Erst hinschauen, dann wählen', wie:'Untersuche jeden Text: Länge? Leerzeichen? Wie häufig ist der häufigste Buchstabe? Kurze Wörter? Wähle danach die Strategie und begründe sie.', hilft:'Hilft bei mehreren verschiedenen Aufgaben.', bsp:'Planen in der Werkstatt' },
      { id:'innehalten', art:'steuern', name:'Nach 5 Minuten innehalten', wie:'Halte nach einigen Minuten an: Komme ich voran? Wenn nicht, wechsle die Strategie statt weiterzuraten.', hilft:'Hilft, nicht in einer Sackgasse stecken zu bleiben.', bsp:'Werkstatt: Strategiewechsel wird protokolliert' },
      { id:'regeln', art:'steuern', name:'Wenn-dann-Regeln formulieren', wie:'Schreibe für jede Strategie auf: Sie passt, wenn …, sie passt nicht, wenn … So entsteht deine persönliche Strategiekarte.', hilft:'Hilft, beim nächsten Mal schneller die richtige Strategie zu finden.', bsp:'Meine Wenn-dann-Regeln', link:'regeln' },
      { id:'meinung', art:'denken', name:'Meinung vorher und nachher vergleichen', wie:'Halte deine Meinung fest, bevor du die Aufgabe bearbeitest. Vergleiche danach: Was hat dich überzeugt?', hilft:'Hilft, Denkfehler zu entdecken.', bsp:'»Viele Schlüssel = sicher?«' }
    ]},
    7: { leit:'Ein schweres Problem wird leichter, wenn man es genau beschreibt und ein Bild dafür findet.', karten:[
      { id:'problem', art:'denken', name:'Das Problem genau benennen', wie:'Frag: Was genau soll geschützt werden – und vor wem? Was ist erlaubt, was nicht?', hilft:'Hilft, wenn eine Lösung im Kreis läuft.', bsp:'Den Schlüssel kann man nicht verschlüsselt schicken' },
      { id:'protokoll', art:'ordnen', name:'Ablauf protokollieren', wie:'Schreibe jeden Schritt auf: Wer hat die Box? Welche Schlösser hängen dran? Kann der Bote sie öffnen?', hilft:'Hilft, Fehler in einem Ablauf zu finden.', bsp:'Simulation mit zwei Schlössern' },
      { id:'analogie', art:'denken', name:'Ein Bild (Analogie) nutzen', wie:'Übertrage, was du am Bild verstanden hast: offenes Schloss ↔ öffentlicher Schlüssel, eigener Schlüssel ↔ privater Schlüssel.', hilft:'Hilft, Abstraktes zu verstehen und zu erklären.', bsp:'Vom Vorhängeschloss zur Ende-zu-Ende-Verschlüsselung' },
      { id:'klein', art:'knacken', name:'Mit kleinen Zahlen rechnen und rückwärts prüfen', wie:'Rechne erst kleine Beispiele von Hand. Prüfe jedes Ergebnis rückwärts: Entschlüsseln muss wieder die Ausgangszahl ergeben.', hilft:'Hilft bei Rechenverfahren wie RSA.', bsp:'4³ : 33 = 1 Rest 31, zurück mit hoch 7' }
    ]},
    8: { leit:'Behauptungen über Daten brauchen Belege – und Zahlen brauchen ein Gefühl für Größen.', karten:[
      { id:'belegen', art:'denken', name:'Schlüsse mit Belegen ziehen', wie:'Belege jede Vermutung mit konkreten Zeilen aus den Daten. Ohne Beleg ist es nur eine Vermutung.', hilft:'Hilft, sauber zu argumentieren.', bsp:'Metadaten: Wer, wann, wo?' },
      { id:'schaetzen2', art:'steuern', name:'Erst schätzen, dann rechnen', wie:'Schätze vorher, welches Passwort am stärksten ist. Vergleiche danach mit der Rechnung.', hilft:'Hilft, falsche Vorstellungen zu entdecken.', bsp:'Passwortrechner' },
      { id:'groessen', art:'knacken', name:'Größenordnungen vergleichen', wie:'Anzahl = Zeichenvorrat hoch Länge. Vergleiche Zehnerpotenzen und rechne in Zeit um: Sekunden, Tage, Jahre.', hilft:'Hilft bei sehr großen Zahlen.', bsp:'26⁶ gegen 62¹²' },
      { id:'regel', art:'denken', name:'Eine eigene Regel ableiten', wie:'Formuliere aus deinen Ergebnissen eine Regel. Prüfe sie an einem eigenen Beispiel – ohne dein Passwort aufzuschreiben.', hilft:'Hilft, Gelerntes im Alltag zu nutzen.', bsp:'Meine Passwort-Regel' }
    ]},
    9: { leit:'Ein gutes Urteil wägt ab: Argumente ordnen, Seiten wechseln, Text prüfen und überarbeiten.', karten:[
      { id:'ordnen', art:'ordnen', name:'Argumente ordnen', wie:'Sammle Pro und Contra in einer Tabelle. Stütze jedes Argument mit einem Fachbegriff aus der Reihe.', hilft:'Hilft, den Überblick zu behalten.', bsp:'Argumente sammeln' },
      { id:'perspektive', art:'denken', name:'Die Perspektive wechseln', wie:'Wie sehen Polizei, Bürgerinnen und Bürger, Kriminelle und Messenger-Anbieter die Frage? Nimm das stärkste Gegenargument auf.', hilft:'Hilft, ein ausgewogenes Urteil zu schreiben.', bsp:'Position beziehen' },
      { id:'ueberarbeiten', art:'steuern', name:'Planen – prüfen – überarbeiten', wie:'Plane den Aufbau, schreibe, prüfe den Text mit den Kriterien als Checkliste und überarbeite ihn.', hilft:'Hilft bei jedem längeren Text.', bsp:'Urteil schreiben' },
      { id:'zerlegen2', art:'steuern', name:'Bei wenig Lust: Aufgabe zerlegen', wie:'Teile die Aufgabe in kleine Teile: erst Argumente, dann Position, dann Urteil. Belohne dich für jeden fertigen Teil.', hilft:'Hilft, wenn eine Aufgabe uninteressant oder zu groß wirkt.', bsp:'Mein Lernprozess: Motivation steuern' }
    ]}
  };
  return { ARTEN:ARTEN, K:K };
})();
