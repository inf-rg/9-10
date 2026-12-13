# Lernkarten Kryptographie × Selbstreguliertes Lernen (SRL) – Konzept

Stand: 13.12.2026 · Grundlage: Leitlinien aus `inf-rg/5-6` (`docs/ROADMAP.md`, `docs/IDEEN-ZIB.md`), SRL-Konzept und SRL-Poster des Rhein-Gymnasiums, Zielvereinbarung 1 und 2 mit der Bezirksregierung (08.12.2026), ZIB-Themenheft »Selbstreguliertes Lernen fördern« (Lesperance u. a. 2023), »Kognitive Aktivierung im Unterricht« (Fauth & Leuders 2018)

---

## Grundsatz

**Die Lernenden der Klasse 9 kennen SRL bereits.** Deshalb gibt es weniger Selbsteinschätzungen als in den Ozobot-Karten der Klassen 5/6. Im Mittelpunkt stehen kognitiv aktivierende Aufgaben und die **fachlichen Lernstrategien** der Kryptoanalyse: Länge untersuchen, alle Schlüssel ausprobieren, nur das erste Wort prüfen, Buchstaben zählen, Musterwörter suchen, Schritt für Schritt durchspielen, mit Randfällen testen.

| Übernommen aus 5-6 | Bewusst knapper als in 5-6 |
|---|---|
| Kartenformat 1024 × 768 (iPad), Design und Schriften | keine Skalen zu Gefühl und Motivation in jeder Karte |
| Plan mit Strategiewahl, Wenn-dann-Hilfe | Plan nur in den Stunden mit Strategien (2–5) und zum Start der Reihe (Ich-kann-Ampel, Ziel) |
| Rückblick: Strategie behalten · anpassen · tauschen, Vorschlag in der nächsten Karte | kein Testprotokoll, kein Halbzeit-Check (Ausnahme: Innehalten in der Werkstatt, Stunde 6) |
| Hilfe holen in drei Stufen (Partner → Tippkarte → Lehrkraft) | keine Teamreflexion je Karte |
| **Concept Map in jeder Stunde** (Pflichtschritt, neue Begriffe gelb) | Ich-kann-Ampel nur zu Beginn und am Ende der Reihe |
| Lernstand nur auf dem Gerät, JSON-Datei, Sichern & abmelden, Lehrkraft-Ansicht mit Rückmeldung | |
| Musterlösungen nicht öffentlich | Lösungen nur als SHA-256-Hash im Code |
| statische Seiten, relative Pfade, klassische Skripte, `tools/pruefen.py` | eigener, schlanker Code (kein Kartenplayer mit Animationen) |

---

## Ablauf einer Karte

| Schritt | Inhalt | Phase (Zimmerman) |
|---|---|---|
| Start | Einstieg, Leitfrage der Stunde, Kann-Sätze, Ablauf, ggf. Rückmeldung der Lehrkraft | Planung |
| Plan (Stunde 1) | Ich-kann-Ampel vorher, persönliches Ziel für die Reihe | Planung |
| Plan (Stunden 2–5) | Strategie wählen und begründen, »Wenn ich nicht weiterkomme, dann …« | Planung |
| Aufgaben | kognitiv aktivierende Aufgaben mit Werkzeugen, Prüfen über Hash, Tippkarten | Handlung |
| Concept Map | neue Begriffe der Stunde einbauen und beschriftet verbinden, eigene Begriffe, offene Fragen | Handlung / Reflexion |
| Abschluss | Rückblick auf die Strategie (nur Stunden 2–5), Stand, Kann-Sätze, »Stunde abschließen« | Reflexion |

**Metareflexion (verbindlich laut Zielvereinbarung):** Stunde 6 »Welche Strategie passt?« – Strategie je Geheimtext planen, in der Werkstatt anwenden, nach 5 Minuten innehalten, auswerten und Wenn-dann-Regeln auf der Strategiekarte festhalten.

**Abschluss der Reihe** (`karten/abschluss.html`): Ich-kann-Ampel nachher im Vergleich zu vorher, Ziel erreicht?, hilfreichste Lernstrategie, Vorsatz. Das Feedback zur Reihe erfolgt anonym auf Papier.

---

## Stunden

| Stunde | Thema | Werkzeuge | Neue Begriffe der Concept Map |
|---|---|---|---|
| 1 | Wie bleibt eine Nachricht geheim? | Zuordnen | Klartext, Geheimtext, Verfahren, Schlüssel, Verschlüsseln, Entschlüsseln, Kerckhoffs-Prinzip |
| 2 | Die Skytale | Skytale-Raster | Skytale, Transposition, Schlüsselraum |
| 3 | Caesar als Algorithmus | Alphabet, Partnerkorrektur | Caesar-Verschlüsselung, Substitution, Algorithmus, Testfall |
| 4 | Wie sicher ist Caesar? | Caesar-Scheibe, Stoppuhr gegen Schätzung | Brute Force, Angreifer |
| 5 | Häufigkeitsanalyse | Häufigkeitsanalyse, Caesar-Scheibe | Häufigkeitsanalyse, Buchstabenhäufigkeit |
| 6 | Welche Strategie passt? | Werkstatt (alle Werkzeuge, Ersetzungstabelle), Strategiekarte | Strategie, Musterwörter, Buchstabenvertauschung |
| 7 | Das Schlüsselproblem | Schloss-Simulation | Schlüsselaustausch, öffentlicher / privater Schlüssel, Ende-zu-Ende-Verschlüsselung |
| 8 | Privatsphäre heute | Metadaten-Tabelle, Passwortrechner | Metadaten, Inhaltsdaten, Passwort, Privatsphäre |
| 9 | Ein Generalschlüssel? | Argumenttabelle, Positionslinie, Checkliste | Generalschlüssel, Urteil |

---

## Daten (`localStorage`, Schlüssel `inf-rg-9-10:lernstand`)

| Feld | Inhalt |
|---|---|
| `name` | freiwillig auf Karte 1 |
| `karten[n].schritt`, `.besucht`, `.fertig`, `.zeit` | Fortschritt je Stunde |
| `karten[n].antworten[id]` | Antworten (Text, Auswahl, Tabellen, Werkzeug-Eingaben) |
| `karten[n].geprueft[id]` | `{ok, versuche, zeit}` je Prüfaufgabe |
| `karten[n].plan` | `{strategie, warum, wenn}` |
| `karten[n].rueck` | `{wirkung, weiter, wie}` |
| `karten[n].hilfe` | genutzte Tipps und Lehrkraft-Fragen |
| `conceptmap` | `{knoten:[{id,text,x,y,art,karte}], kanten:[{id,a,b,wort,karte}]}` |
| `strategiekarte` | Wenn-dann-Regeln je Strategie |
| `reihe` | `ampelVorher`, `ampelNachher`, `ziel`, `zielErreicht`, `zielWeil`, `hilfreicheStrategie`, `vorsatz` |
| `rueckmeldung[n]` | Rückmeldung der Lehrkraft `{text, datum}` |

---

## Roadmap

- [x] Grundgerüst, Lizenz, Schriften, SRL-Symbole, Prüfskript
- [x] Karten 1–9 mit Aufgaben, Werkzeugen, Tippkarten und Concept Map
- [x] Lösungen nur als Hash, Klartext lokal
- [x] Lernplan, Strategiekarte, Concept Map, Abschluss der Reihe
- [x] Lehrkraft-Ansicht mit Überblick, Prüfaufgaben, Antworten, Strategien, Concept Maps, Rückmeldung
- [x] Verlinkung über inf-rg.de/9/
- [ ] Erprobung auf dem iPad (Safari) in einer Lerngruppe: Zeitbedarf, Lesemenge, Bedienung der Concept Map
- [ ] Druckansicht je Karte (Antworten für den Hefter)
- [ ] Optional: Implementierung in Scratch oder Tabellenkalkulation (Stunde 6, Vertiefung) als eigene Karte
- [ ] Weitere Unterrichtsvorhaben der Klassen 9 und 10 in eigenen Ordnern
