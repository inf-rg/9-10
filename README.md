# Informatik Klasse 9/10 – Rhein-Gymnasium Köln

Materialien für das Wahlpflichtfach Mathematik-Informatik. Die Seiten laufen im Browser, sind für das iPad im 4:3-Format gebaut und funktionieren ohne Installation.

**Online:** <https://inf-rg.github.io/9-10/krypto/> · Einstieg für Schülerinnen und Schüler über <https://inf-rg.github.io/9/> (oder inf-rg.de → Jahrgangsstufe 9)

## Projekte

| Ordner | Inhalt |
|---|---|
| `krypto/` | **Geheim ist geheim? – Lernkarten Kryptographie** (UV 9.4): 9 interaktive Lernkarten, eine je Stunde |
| `docs/uv-9-4/` | Reihenplanung, Lernplan und Arbeitsblätter der Reihe als Markdown (ohne Lösungen) |
| `docs/KONZEPT.md` | Leitlinien, Aufbau der Karten, Datenformat, Roadmap |
| `docs/rechte.md` | Herkunft und Rechte aller Inhalte |

## Lernkarten Kryptographie (`krypto/`)

| Datei | Inhalt |
|---|---|
| `index.html` | Startseite der Reihe: Leitfrage, neun Karten, Lernstand laden |
| `karten/karte.html?n=1` … `?n=9` | Lernkarte je Stunde: Start · (Plan) · Aufgaben · Concept Map · Abschluss |
| `karten/conceptmap.html` | Die eigene Concept Map über die ganze Reihe |
| `karten/strategiekarte.html` | Wenn-dann-Regeln zu den Angriffsstrategien und Strategien je Stunde |
| `karten/lernplan.html` | Lernplan mit Lernzeit-Aufgaben, Hilfen und Stand |
| `karten/abschluss.html` | Abschluss der Reihe: Ich-kann-Ampel vorher/nachher, Ziel, Vorsatz |
| `lehrkraft.html` | Lehrkraft-Ansicht: abgegebene Lernstand-Dateien auswerten, Rückmeldung je Stunde zurückgeben |
| `datenschutz.html` | Datenschutzhinweise |
| `assets/js/basis.js` | Skalierung 1024 × 768, Lernstand, JSON-Datei, Menü, SHA-256-Prüfung |
| `assets/js/daten.js` | Inhalte aller Karten (Texte, Aufgaben, Tipps, Begriffe, Strategien) |
| `assets/js/karte.js` | Ablauf einer Karte, Plan, Abschluss, Hilfe in drei Stufen |
| `assets/js/aufgaben.js` | Aufgabentypen (Freitext, Prüfen, Auswahl, Zuordnen, Tabelle, Skala) |
| `assets/js/werkzeuge.js` | Skytale-Raster, Caesar-Scheibe, Häufigkeitsanalyse, Werkstatt mit Ersetzungstabelle, Schloss-Simulation, RSA-Rechner, Passwortrechner |
| `assets/js/concept-map.js` | Concept Map: Begriffe legen, ziehen, beschriftet verbinden |
| `assets/js/editor.js` | Editor-Fenster zu jedem Textfeld (Knopf »✎ Editor«): fett, kursiv, unterstrichen, Listen, Tabellen; beim Schließen wird der Text als lesbare Textschreibweise (`**fett**`, `- Liste`, `| Tabelle |`) ins Textfeld geschrieben |
| `assets/js/diagramm.js`, `assets/css/diagramm.css` | Diagramm-Editoren für Stunde 3 im eigenen Fenster: Struktogramm (Nassi-Shneiderman) oder Programmablaufplan (Anweisung, Ein-/Ausgabe, Schleife, Verzweigung); Lehrkraft-Ansicht zeigt beide Diagramme und eine Textfassung |
| `assets/js/srl.js` | Seite »Mein Lernprozess« nach dem Vorbild von inf-rg/5-6: Stunde 6 vollständig (Emotionen, Ziel und Teilziele, Motivation), Stunde 9 nur Motivation; Rückblick im Abschluss |
| `assets/js/strategiekarten.js`, `karten/strategiekarte.html` | Strategiekarte zu jedem Thema (je 4–5 Lernstrategien mit Art, »So geht’s«, »Hilft, wenn …«, Beispiel aus der Stunde; markierbar als »probiere ich aus« / »hat mir geholfen«) und »Meine Wenn-dann-Regeln«; Menüpunkt »Strategiekarten«, Auswahl oben auf der Seite |

### Lösungen

Das Repository ist öffentlich. Lösungen stehen deshalb **nicht im Klartext** im Code: `daten.js` enthält nur `sha256("uv94:" + id + ":" + Antwort)`. Die Antwort wird vorher vereinheitlicht (Großbuchstaben, Umlaute ausgeschrieben, nur A–Z und 0–9). Die Klartext-Lösungen und das Skript, das die Hashes einsetzt, liegen nur lokal bei der Lehrkraft (per `.gitignore` ausgeschlossen).

## Nutzung

- **Online:** über GitHub Pages (<https://inf-rg.github.io/9-10/krypto/>)
- **Lokal:** Ordner herunterladen und `krypto/index.html` in Edge, Chrome oder Safari öffnen. Alle Verweise sind relativ, es wird kein Server benötigt.

## Datenschutz

Der Lernstand wird **nur auf dem eigenen Gerät** gespeichert (Browser-Speicher, Schlüssel mit dem Präfix `inf-rg-9-10:`) und auf Wunsch als JSON-Datei (Menü ☰ → »Lernstand speichern«). Es werden keine Daten an einen Server übertragen. Auf geteilten iPads: Menü ☰ → »Sichern & abmelden«. Ausführlich: [krypto/datenschutz.html](krypto/datenschutz.html).

Die Schriften (Lato, Nunito, Carlito) liegen im Repository (SIL Open Font License 1.1). Es werden keine fremden Server angesprochen – mit einer Ausnahme: Das YouTube-Video in Karte 2 wird erst nach einem Klick auf »Video laden« über youtube-nocookie.com geladen.

## Prüfung

`tools/pruefen.py` (auch als GitHub Action) prüft alle HTML-, JS- und CSS-Dateien auf absolute Pfade, tote Verweise und ES-Module.

## Lizenz

[CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.de) – Carsten Reinhardt, Rhein-Gymnasium Köln.

- **Frei nutzen und bearbeiten**, im Unterricht und überall sonst.
- **Weitergabe nur kostenlos** (nicht kommerziell) und **unter gleichen Bedingungen**.
- **Namensnennung:** »Lernkarten Kryptographie« von Carsten Reinhardt, Rhein-Gymnasium Köln, https://github.com/inf-rg/9-10, CC BY-NC-SA 4.0

Rechte Dritter: [docs/rechte.md](docs/rechte.md). Lizenztext: [LICENSE](LICENSE).
