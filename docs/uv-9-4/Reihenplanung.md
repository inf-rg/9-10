# Reihenplanung UV 9.4: Geheim ist geheim? Sichere Kommunikation mit Kryptographie

Stand: 14.12.2026 · Carsten Reinhardt, Rhein-Gymnasium Köln

## Überblick

Die Reihe umfasst 9 Unterrichtsstunden (ca. 3 Wochen bei Doppel- plus Einzelstunde). Die Lernenden entwickeln, knacken und verbessern Verschlüsselungsverfahren selbst, statt sie nur anzuwenden.

**Leitfrage:** Wann ist eine geheime Nachricht wirklich geheim – damals und heute?

**Einordnung im SILP (WP Mathematik-Informatik, Jg. 9):** UV 9.4, nach 9.3 „Mein digitaler Fußabdruck“. Verbindlich sind historische Aspekte, Skytale, Caesar-Verschlüsselung und aktuelle Möglichkeiten zum Schutz der Privatsphäre.

| Bereich | Schwerpunkte |
| --- | --- |
| Kompetenzbereiche | Argumentieren; Modellieren und Implementieren; Darstellen und Interpretieren |
| Inhaltsfelder | Information und Daten; Algorithmen; Informatiksysteme; Informatik, Mensch und Gesellschaft |
| Inhaltliche Schwerpunkte | Codierung von Daten; Algorithmen entwerfen, darstellen, analysieren und beurteilen; Informatiksysteme im Kontext rechtlicher Normen; Chancen und Risiken |

**Prinzipien der kognitiven Aktivierung in dieser Reihe:**

- **Problem vor Verfahren:** Jedes Verfahren wird aus einem Problem heraus entwickelt (Bote liest mit, Stab fehlt, Schlüssel muss übergeben werden).
- **Angreifer-Perspektive:** Die Lernenden knacken ihre eigenen und fremde Verfahren. Sicherheit wird so begründet, nicht behauptet.
- **Vorhersage vor Erprobung:** Schätzungen (Zeitaufwand, Anzahl der Schlüssel) werden notiert und anschließend überprüft.
- **Kognitive Konflikte:** „Doppelt verschlüsseln ist sicherer“ und „Viele Schlüssel bedeuten Sicherheit“ werden gezielt widerlegt.
- **Fehleranalyse:** Fehlerhafte Algorithmen werden mit selbst gewählten Testfällen untersucht.
- **Transfer und Urteil:** Erkenntnisse aus der Geschichte werden auf Messenger, Passwörter und die Generalschlüssel-Debatte übertragen.

## Stundenübersicht

Die Reihe führt in drei Phasen von der Geschichte zur Gegenwart: Verfahren entwickeln (Std. 1–3), Verfahren angreifen und beurteilen (Std. 4–6), Transfer auf heutige Kommunikation (Std. 7–9).

| Std. | Thema | Aktivierender Kern | Material |
| --- | --- | --- | --- |
| 1 | Wie bleibt eine Nachricht geheim? | Eigene Verfahren erfinden und gegenseitig knacken; Fachbegriffe aus den Erfahrungen ableiten | AB 1 |
| 2 | Die Skytale – Verschlüsseln durch Umstellen | Geheimtext ohne Stab knacken; Schlüsselraum aus der Textlänge erschließen | AB 2, Papierstreifen, Rundhölzer/Stifte |
| 3 | Caesar als Algorithmus | Verfahren als Struktogramm formulieren; Fehler in einem Algorithmus mit Testfällen finden | AB 3 |
| 4 | Wie sicher ist Caesar? | Zeitaufwand schätzen, dann Brute Force; „Doppelt verschlüsseln“ widerlegen | AB 4, Caesar-Scheiben |
| 5 | Häufigkeitsanalyse | Geheimtext über Buchstabenhäufigkeit knacken; Grenzen der Methode entdecken | AB 5 |
| 6 | Viele Schlüssel = sicher? | Widerspruch 26! Schlüssel vs. schnell geknackt; optional Implementierung | AB 5 (Teil B), Scratch oder Tabellenkalkulation |
| 7 | Das Schlüsselproblem | Vorhängeschloss-Rollenspiel; Idee der Ende-zu-Ende-Verschlüsselung; RSA mit kleinen Zahlen | AB 6, Kiste/Box, zwei Schlösser |
| 8 | Privatsphäre heute | Was schützt Ende-zu-Ende, was nicht? Metadaten; Passwortstärke berechnen | AB 7 |
| 9 | Generalschlüssel für Behörden? | Begründetes Urteil mit Fachargumenten der Reihe; Sicherung | AB 8 |

## Stundenverläufe

Zeitangaben beziehen sich auf 45 Minuten. In der Doppelstunde lassen sich zwei aufeinanderfolgende Stunden zusammenlegen.

### Stunde 1: Wie bleibt eine Nachricht geheim?

**Ziel:** Die Lernenden unterscheiden Klartext, Geheimtext, Verfahren und Schlüssel und begründen, warum ein Verfahren nicht nur durch Geheimhaltung sicher sein sollte.

1. **Einstieg (5 min):** Szenario: Zwei Personen wollen sich verständigen, ein neugieriger Bote überbringt jede Nachricht. Leitfrage an die Tafel.
2. **Erarbeitung I (15 min):** Partner erfinden ein Verfahren und verschlüsseln einen Satz (AB 1, Aufgabe 1–2).
3. **Erarbeitung II (12 min):** Geheimtexte werden getauscht und angegriffen. Die Paare notieren, was beim Knacken geholfen hat.
4. **Sicherung (13 min):** Fachbegriffe werden aus den Erfahrungen abgeleitet. Impuls: „Was passiert, wenn der Bote euer Verfahren kennt?“ → Trennung von Verfahren und Schlüssel (Kerckhoffs-Prinzip).

### Stunde 2: Die Skytale

**Ziel:** Die Lernenden erklären die Skytale als Transpositionsverfahren und bestimmen ihren Schlüsselraum.

1. **Einstieg (5 min):** Kurzer historischer Kontext (Sparta, ca. 5. Jh. v. Chr.). Ein Papierstreifen mit Buchstabensalat wird gezeigt.
2. **Erarbeitung I (12 min):** Mit Stift und Papierstreifen eine eigene Nachricht verschlüsseln (AB 2, Aufgabe 1).
3. **Erarbeitung II (18 min):** Einen Geheimtext ohne Stab knacken (AB 2, Aufgabe 2–3). Die Lernenden entdecken, dass nur Teiler der Textlänge als „Stabdicke“ infrage kommen.
4. **Sicherung (10 min):** Problemfrage (AB 2, Aufgabe 4): „Welche Buchstaben kommen im Geheimtext vor?“ → Die Buchstaben bleiben dieselben, nur ihre Reihenfolge ändert sich (Transposition).

### Stunde 3: Caesar als Algorithmus

**Ziel:** Die Lernenden stellen die Caesar-Verschlüsselung als Algorithmus dar und finden Fehler durch geeignete Testfälle.

1. **Einstieg (5 min):** Caesar-Scheibe oder Alphabet-Streifen; eine kurze Botschaft wird gemeinsam entschlüsselt.
2. **Erarbeitung I (15 min):** Die Lernenden formulieren den Algorithmus als nummerierte Handlungsanweisung oder Struktogramm (AB 3, Aufgabe 1–2).
3. **Erarbeitung II (15 min):** Ein fehlerhafter Algorithmus wird untersucht (AB 3, Aufgabe 3). Die Lernenden suchen eine Eingabe, die den Fehler zeigt, und korrigieren ihn.
4. **Sicherung (10 min):** Begriff Substitution; Vergleich mit der Skytale. Merksatz: Gute Testfälle prüfen die Ränder (Z, Leerzeichen, Satzzeichen).

### Stunde 4: Wie sicher ist Caesar?

**Ziel:** Die Lernenden bestimmen den Schlüsselraum, führen einen Brute-Force-Angriff durch und widerlegen die Annahme, dass doppeltes Verschlüsseln immer sicherer ist.

1. **Einstieg (5 min):** Vorhersage notieren: „Wie lange braucht ihr, um eine Caesar-Nachricht ohne Schlüssel zu knacken?“
2. **Erarbeitung I (15 min):** Brute Force am Geheimtext (AB 4, Aufgabe 1–2), Abgleich mit der Vorhersage.
3. **Erarbeitung II (15 min):** Doppelt verschlüsseln (AB 4, Aufgabe 3–4): Caesar + Caesar bringt nichts, Skytale + Caesar schon.
4. **Sicherung (10 min):** Brute Force und Schlüsselraum als Fachbegriffe; Übertragung: Wie lange bräuchte ein Computer?

### Stunde 5: Häufigkeitsanalyse

**Ziel:** Die Lernenden knacken einen Geheimtext mit der Häufigkeitsanalyse und benennen ihre Grenzen.

1. **Einstieg (5 min):** Impuls: „Ihr kennt den Schlüssel nicht und wollt nicht alle 25 durchprobieren. Was verrät der Text selbst?“
2. **Erarbeitung I (20 min):** Buchstaben auszählen und mit der Häufigkeit im Deutschen vergleichen (AB 5, Teil A, Aufgabe 1–3).
3. **Erarbeitung II (10 min):** Grenzen: kurzer Text und Text mit wenig „e“ (AB 5, Teil A, Aufgabe 4).
4. **Sicherung (10 min):** Wann funktioniert die Methode, wann nicht? Tafelbild mit Bedingungen.

### Stunde 6: Viele Schlüssel = sicher?

**Ziel:** Die Lernenden erklären, warum ein großer Schlüsselraum allein keine Sicherheit garantiert.

1. **Einstieg (5 min):** Behauptung an der Tafel: „Mit 400 Quadrillionen Schlüsseln ist meine Geheimschrift unknackbar.“ Zustimmung per Handzeichen festhalten.
2. **Erarbeitung (25 min):** AB 5, Teil B: Schlüsselanzahl der allgemeinen Buchstabenvertauschung bestimmen und erklären, warum die Häufigkeitsanalyse trotzdem funktioniert.
3. **Alternative oder Vertiefung (bis 25 min):** Caesar in Scratch oder in einer Tabellenkalkulation umsetzen, mit Brute-Force-Ausgabe aller 25 Verschiebungen.
4. **Sicherung (15 min):** Abstimmung wiederholen und Meinungsänderungen begründen lassen. Merksatz: Sicher ist ein Verfahren erst, wenn kein Angriff schneller ist als das Ausprobieren aller Schlüssel.

### Stunde 7: Das Schlüsselproblem

**Ziel:** Die Lernenden beschreiben das Problem der Schlüsselübergabe, erklären eine Lösungsidee ohne vorherigen Schlüsseltausch und ver- und entschlüsseln mit RSA eine kleine Zahl. Sie begründen, warum RSA sicher ist, obwohl der öffentliche Schlüssel bekannt ist.

1. **Einstieg (5 min):** Rückgriff: „Alle bisherigen Verfahren setzen voraus, dass beide den Schlüssel kennen. Wie kommt er zu Person B, wenn der Bote alles mitliest?“
2. **Erarbeitung I (15 min):** Rollenspiel mit Box und zwei Vorhängeschlössern (AB 6) oder Simulation auf der Lernkarte. Die Gruppen entwickeln selbst ein Protokoll, bei dem keine Schlüssel getauscht werden.
3. **Sicherung I (5 min):** Übertragung auf digitale Kommunikation: Jedes Gerät hat ein eigenes Schloss (öffentlicher Schlüssel) und einen eigenen Schlüssel (privater Schlüssel). Begriff Ende-zu-Ende-Verschlüsselung.
4. **Erarbeitung II (15 min):** Lernkarte »Schlösser aus Zahlen«: RSA mit kleinen Zahlen. Öffentlicher Schlüssel 3 und 33, privater Schlüssel 7 und 33, Buchstaben als Zahlen (A = 1 … Z = 26). D (= 4) von Hand verschlüsseln (4³ = 64, Rest 31), die Geheimzahl 17 mit dem RSA-Rechner entschlüsseln (Rest 8 = H). Kognitiv aktivierend: Wie kann der Bote trotzdem herausfinden, welcher Buchstabe verschickt wurde? (Er verschlüsselt alle 26 Buchstaben selbst – Brute Force wie in Stunde 4.)
5. **Sicherung II (5 min):** 33 = 3 · 11: Wer die Primzahlen kennt, kann den privaten Schlüssel berechnen. Bei echtem RSA hat die Zahl über 600 Stellen. Merksatz: Multiplizieren ist leicht, Zerlegen in Primzahlen sehr schwer. Messenger nutzen dieselbe Grundidee, rechnen heute aber meist mit anderen Verfahren.

### Stunde 8: Privatsphäre heute

**Ziel:** Die Lernenden unterscheiden Inhaltsdaten und Metadaten und beurteilen die Stärke von Passwörtern.

1. **Einstieg (5 min):** Screenshot der Messenger-Meldung „Nachrichten sind Ende-zu-Ende-verschlüsselt“. Frage: „Was weiß der Anbieter trotzdem über euch?“
2. **Erarbeitung I (15 min):** AB 7, Teil A: Metadaten einer Chat-Woche auswerten. Rückbezug auf UV 9.3 (digitaler Fußabdruck).
3. **Erarbeitung II (15 min):** AB 7, Teil B: Anzahl möglicher Passwörter berechnen und eine eigene Passwortregel begründen.
4. **Sicherung (10 min):** Drei konkrete Schutzmaßnahmen für den eigenen Alltag festhalten und begründen.

### Stunde 9: Generalschlüssel für Behörden?

**Ziel:** Die Lernenden formulieren ein begründetes Urteil und nutzen dabei Fachargumente aus der Reihe.

1. **Einstieg (5 min):** Fallbeschreibung (AB 8): Behörden fordern einen Zugang zu verschlüsselten Chats.
2. **Erarbeitung (20 min):** Argumente sammeln, jeweils mit Bezug auf ein Fachkonzept der Reihe (Schlüsselraum, Kerckhoffs, Schlüsselproblem).
3. **Positionierung (10 min):** Positionslinie im Raum, Begründungen austauschen.
4. **Sicherung (10 min):** Schriftliches Urteil (AB 8, Aufgabe 3) und Rückkehr zur Leitfrage der Reihe.

## Selbstreguliertes Lernen (SRL) in der Reihe

Die Reihe eignet sich gut für SRL, weil Kryptoanalyse selbst eine Strategiewahl ist: Je nach Geheimtext muss man zwischen Brute Force, Häufigkeitsanalyse, Musterwörtern und Längenanalyse entscheiden. Diese fachlichen Lernstrategien werden ausdrücklich benannt, geübt und in einer Metareflexionsphase (Std. 6) auf ihre Wirksamkeit hin beurteilt. Damit ist die verbindliche Vereinbarung erfüllt, in jeder Unterrichtseinheit mindestens eine Phase der Metareflexion fachlicher Lernstrategien einzuplanen.

**Bezug:** Zielvereinbarung 1 mit der Bezirksregierung (08.12.2026), Merkmale a–e und Teilziele 1–3; zyklisches Modell nach Zimmerman (Planung – Handlung – Reflexion); SRL-Poster der Schule.

### Fachliche Lernstrategien der Reihe

| Strategie | Wann sinnvoll? | Eingeführt in |
| --- | --- | --- |
| Längenanalyse (Teiler der Textlänge) | Transposition, z. B. Skytale | Std. 2 |
| Systematisches Testen mit Randfällen | Algorithmen prüfen | Std. 3 |
| Brute Force (alle Schlüssel probieren) | kleiner Schlüsselraum | Std. 4 |
| Häufigkeitsanalyse | lange Texte mit Substitution | Std. 5 |
| Musterwörter (UND, DER, DIE) und kurze Wörter | kurze Texte, untypische Verteilung | Std. 5 |
| Fachbegriffe in einer Concept-Map ordnen | Vorwissen aktivieren und Wissen strukturieren | Std. 1, 9 |

### SRL-Elemente je Stunde

| Std. | Phase (Zimmerman) | SRL-Element | Kriterium der Zielvereinbarung |
| --- | --- | --- | --- |
| 1 | Planung | Concept-Map zum Vorwissen (Passwörter, Messenger, UV 9.3). Lernplan austeilen, Ich-kann-Ziele mit Ampel einschätzen und ein persönliches Ziel notieren. | Ziele setzen; Information über Ziele und Erfolgskriterien |
| 2 | Planung, Handlung | Vor AB 2, Aufgabe 2 notieren: „Wie gehe ich vor? Woran merke ich, dass ich richtig liege?“ Danach Abgleich mit dem tatsächlichen Vorgehen. | a) eigene Lösungswege; b) Teilschritte |
| 3 | Handlung, Reflexion | Kriteriengeleiteter Partnerkorrekturbogen zum Struktogramm (Eindeutigkeit, Überlauf, Leerzeichen, Testfälle). Selbsterklärung mit Satzanfängen: „Mein Testfall ist gut, weil …“ | Partnerkorrekturbögen; positive Fehlerkultur |
| 4 | Reflexion | Vergleich von geschätzter und tatsächlicher Zeit. Attribution: „Warum lag ich daneben?“ | Ergebnisse kontrollieren; Attribution |
| 5 | Handlung | Bei AB 5, Teil A, Aufgabe 4 bewusst ein Scheitern erzeugen. Bei „Aufgabe zu schwer?“ greifen die Fragen vom SRL-Poster, gestufte Tipps liegen in der Hilfe-Spalte des Lernplans. | c) adaptive Unterstützung; Scaffolding |
| 6 | **Metareflexion** | Strategiewahl-Aufgabe (s. u.) mit vier Geheimtexten, anschließend Vergleich der Lösungswege nach dem Neriage-Prinzip. | e) begründete Strategiewahl; Metareflexion |
| 7 | Handlung | Die Schritttabelle im Rollenspiel dient dem Monitoring: Jeder Transport wird auf „verschlossen?“ geprüft. | Überwachen |
| 8 | Planung | Lebensweltbezug: Eigene Passwortregel und drei Schutzmaßnahmen werden als persönliche Ziele für den Alltag formuliert. | d) sinnstiftender Kontext |
| 9 | Reflexion | Kriteriengeleiteter Selbstreflexionsbogen zum Urteil. Ampel aus Std. 1 erneut einschätzen und vergleichen. Feedback der Lernenden zur Reihe. | Selbstreflexionsbögen; Feedback der Lernenden |

### Kern: Metareflexion zur Strategiewahl (Std. 6)

Die Lernenden erhalten vier neue Geheimtexte: einen langen Caesar-Text, einen sehr kurzen Caesar-Text, eine Skytale-Nachricht und eine allgemeine Buchstabenvertauschung.

1. **Vor dem Bearbeiten (Planung):** Für jeden Text notieren die Lernenden, welche Strategie sie wählen und warum.
2. **Während des Bearbeitens (Monitoring):** Nach 5 Minuten halten sie kurz inne: „Komme ich voran? Muss ich die Strategie wechseln?“
3. **Danach (Evaluation und Regulation):** Sie beurteilen, welche Strategie bei welchem Text wirksam war und welche nicht, und formulieren eine Wenn-dann-Regel, z. B.: „Wenn der Text kurz ist, dann …“
4. **Im Klassengespräch:** Unterschiedliche Lösungswege werden vorgestellt (zuerst die weniger weit gekommenen), verglichen und zu einer gemeinsamen Strategiekarte „Geheimtexte knacken“ zusammengeführt.

### Lernplan, Hilfen und Leistungsüberprüfung

- **Lernplan:** Die Kompetenzspalte nennt die fachlichen Lernstrategien aus der Tabelle oben. Die Hilfe-Spalte enthält gestufte Tipps nach Strategie, die Lernzeit-Aufgaben stammen aus AB 2, 4 und 5.
- **Vorwissen und Abschluss:** Die Concept-Map aus Std. 1 wird in Std. 9 ergänzt und farbig markiert. So sehen die Lernenden ihren Lernzuwachs.
- **Klassenarbeit:** Eine Aufgabe verlangt, für einen unbekannten Geheimtext eine Strategie zu wählen und die Wahl zu begründen. So spiegelt die Prüfung die Unterrichtskultur wider (Teilziel 3).

## Lernstrategien in den Aufgaben

Jede Aufgabe der Lernkarten verlangt mindestens eine Lernstrategie. Die fachlichen Strategien zum Knacken und Testen werden in den Stunden 2–5 eingeführt und in Stunde 6 bewusst ausgewählt. Allgemeine Lernstrategien ziehen sich durch die ganze Reihe.

**Arten von Lernstrategien**

| Art | Strategien in dieser Reihe |
| --- | --- |
| Fachlich (Problemlösen in der Informatik) | Länge untersuchen, alle Schlüssel ausprobieren (Brute Force), nur das erste Wort prüfen, Buchstaben zählen (Häufigkeitsanalyse), Musterwörter suchen, Schritt für Schritt durchspielen, mit Randfällen testen, Problem in Teilschritte zerlegen |
| Kognitiv: Organisation | Begriffe ordnen, vergleichen und vernetzen (Concept Map, Zuordnung, Tabellen) |
| Kognitiv: Elaboration | Vermutungen bilden, begründen, verallgemeinern, Analogien nutzen, Gegenbeispiele finden, Perspektive wechseln |
| Metakognitiv | Planen (Ziel, Strategiewahl), Überwachen (Vorhersage prüfen, innehalten, kriteriengeleitet kontrollieren), Regulieren (Strategie wechseln, überarbeiten), Bewerten (Rückblick, Wenn-dann-Regeln) |
| Ressourcenbezogen | Hilfe in drei Stufen holen (Partner → Tippkarte → Lehrkraft), arbeitsteilig zusammenarbeiten, Feedback geben und annehmen |

**Durchgängig in jeder Stunde:** Concept Map ergänzen (Organisation), Hilfe in drei Stufen (ressourcenbezogen) und, in den Stunden 2–5, Plan und Rückblick auf die gewählte Strategie (metakognitiv).

**Zuordnung zu den Aufgaben** (Schritte der Lernkarten; AB = Arbeitsblatt)

| Std. | Aufgabe | Lernstrategie, die angewendet werden muss | Art |
| --- | --- | --- | --- |
| 1 | Start der Reihe: Ich-kann-Ampel, persönliches Ziel | Lernstand einschätzen, realistisches Ziel setzen | metakognitiv: Planen |
| 1 | Verfahren erfinden (AB 1, 1–2) | eigene Lösung entwickeln, an Bekanntes anknüpfen | Elaboration |
| 1 | Angriff (AB 1, 3) | Geheimtext systematisch nach Merkmalen untersuchen (Länge, Wortgrenzen, häufige Zeichen) | fachlich: Muster suchen |
| 1 | Der Bote kennt das Verfahren (AB 1, 4) | Angreiferperspektive einnehmen, begründen | Elaboration |
| 1 | Fachbegriffe zuordnen | Begriffe vergleichen und voneinander abgrenzen | Organisation |
| 1 | Concept Map Vorwissen (M1) | Vorwissen aktivieren, Begriffe ordnen und vernetzen, offene Fragen notieren | Organisation, Planen |
| 2 | Plan | Strategie wählen und begründen | metakognitiv: Planen |
| 2 | Ohne Stab knacken (AB 2, 2) | Länge untersuchen, Stabdicken systematisch ausprobieren | fachlich |
| 2 | Abkürzung finden (AB 2, 3) | vom Einzelfall verallgemeinern (nur Teiler der Länge) | Elaboration |
| 2 | Vergleich (AB 2, 4) | zählen und vergleichen, Vermutung am Text prüfen | fachlich, Elaboration |
| 3 | Ausprobieren (XYLOFON) | Randfälle bemerken und lösen | fachlich: Randfälle |
| 3 | Algorithmus formulieren (AB 3, 2) | Problem in eindeutige Teilschritte zerlegen, als Struktogramm darstellen | fachlich: Zerlegen, Organisation |
| 3 | Mias Fehler (AB 3, 3) | Algorithmus Schritt für Schritt durchspielen, mit Randfällen testen, Fehlerursache erklären | fachlich, Überwachen |
| 3 | Partnerkorrektur (M3) | kriteriengeleitet prüfen, Feedback geben und für die Überarbeitung nutzen | Überwachen, Regulieren, Zusammenarbeit |
| 3 | Umkehrung (AB 3, 4) | Verfahren umkehren, Zusammenhang 3 + x = 26 erkennen | Elaboration |
| 4 | Plan und Schätzung | Vorhersage treffen, später mit der gemessenen Zeit vergleichen | Überwachen (Kalibrieren) |
| 4 | Knacken (AB 4, 2) | alle Schlüssel ausprobieren, nur das erste Wort prüfen | fachlich |
| 4 | Doppelt hält besser? (AB 4, 3) | Behauptung durch Ausprobieren prüfen, Ergebnis verallgemeinern (3 + 5 = 8) | Elaboration |
| 4 | Besser kombinieren, Ausblick (AB 4, 4–5) | Anzahlen abschätzen und kombinieren, Folgerung ziehen | fachlich, Elaboration |
| 5 | Vermutung | Hypothese vor der Arbeit formulieren | Elaboration |
| 5 | Zählen und knacken (AB 5, A 2–3) | Buchstaben zählen, Verteilung mit dem Deutschen vergleichen; arbeitsteilig zählen | fachlich, Zusammenarbeit |
| 5 | Grenzen (AB 5, A 4) | Scheitern der Strategie erkennen und zu Brute Force oder Musterwörtern wechseln, Bedingungen formulieren | Regulieren, Bewerten |
| 6 | Viele Schlüssel = sicher? (AB 5, B) | Widerspruch klären, Meinung vorher und nachher vergleichen | Elaboration, Überwachen |
| 6 | Planen (M4, Schritt 1) | Merkmale jedes Textes analysieren und Strategie begründet auswählen | Planen |
| 6 | Werkstatt (M4, Schritt 2) | gewählte Strategie anwenden, nach 5 Minuten innehalten, bei Bedarf wechseln | Überwachen, Regulieren |
| 6 | Auswerten, Strategiekarte (M4 3–4, M5) | Wirksamkeit bewerten, Wenn-dann-Regeln formulieren | Bewerten |
| 7 | Das Problem (AB 6, 1) | Problem präzisieren (Schlüssel für den Schlüssel) | Elaboration |
| 7 | Zwei Schlösser (AB 6, 2–3) | Vorgehen modellieren und protokollieren, jeden Transport prüfen | Organisation, Überwachen |
| 7 | Abkürzung, Übertragung (AB 6, 4–5) | Analogie Schloss → öffentlicher Schlüssel nutzen | Elaboration (Analogie) |
| 7 | Schlösser aus Zahlen (RSA) | mit kleinen Zahlen rechnen und rückwärts prüfen; Angreiferperspektive einnehmen (alle Buchstaben durchprobieren); Sicherheit über die schwere Primzahlzerlegung begründen | fachlich, Überwachen, Elaboration |
| 8 | Metadaten (AB 7, A) | Schlüsse aus Daten ziehen und mit Zeilen belegen | Elaboration |
| 8 | Passwörter (AB 7, B) | Vorhersage vor der Rechnung, Ergebnis vergleichen, eigene Regel ableiten | Überwachen, Elaboration |
| 9 | Argumente sammeln (AB 8, 1) | Argumente ordnen und jeweils mit einem Fachbegriff stützen | Organisation, Elaboration |
| 9 | Position beziehen (AB 8, 2) | Perspektiven abwägen, Gegenargument aufnehmen | Elaboration |
| 9 | Urteil schreiben (AB 8, 3; M6) | Text planen, kriteriengeleitet prüfen und überarbeiten | Planen, Überwachen, Regulieren |
| 9 | Abschluss der Reihe | Ampel vorher/nachher vergleichen, Ziel prüfen, Vorsatz formulieren | Bewerten |

**In der Klausur** werden die fachlichen Strategien gezielt abgefragt: Aufgabe 2 (Länge untersuchen), Aufgabe 3 (Schritt für Schritt durchspielen, Randfälle testen), Aufgabe 4 (Strategie begründet wählen, Grenzen der Häufigkeitsanalyse erkennen) und Aufgabe 5 (RSA mit kleinen Zahlen, Angreiferperspektive).

## Leistungsüberprüfung, Differenzierung, Material

**Leistungsüberprüfung:** Ein Teil einer Klassenarbeit (1 Ustd.) kann eine Aufgabe enthalten, die Verfahren und Urteil verbindet. Beispiel: Einen Caesar-Geheimtext per Häufigkeitsanalyse knacken, den Lösungsweg beschreiben und beurteilen, ob eine vorgeschlagene „Verbesserung“ die Sicherheit erhöht. Für die sonstigen Leistungen eignen sich die AB-Ergebnisse, das schriftliche Urteil aus Stunde 9 und gegebenenfalls die Implementierung.

**Differenzierung:**

- **Unterstützung:** Caesar-Scheiben, vorgezeichnete Häufigkeitstabellen und gestufte Tipps (Tippkarten am Pult) zu AB 2, 3 und 5.
- **Erweiterung:** Vigenère-Verschlüsselung als „Caesar mit wechselndem Schlüssel“ und die Frage, warum die einfache Häufigkeitsanalyse dort versagt. Alternativ: Brute Force für Caesar in Scratch programmieren.

**Benötigtes Material:**

- Papierstreifen (ca. 2 cm × 60 cm) und Rundhölzer oder dicke Stifte in zwei Durchmessern
- Caesar-Scheiben (Bastelvorlage oder ausgedruckt)
- Eine Box mit zwei Ösen und zwei Vorhängeschlössern mit unterschiedlichen Schlüsseln
- Arbeitsblätter AB 1–8 (separates Dokument)
- Optional: Scratch oder Tabellenkalkulation auf den Schulrechnern
