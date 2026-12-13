# Arbeitsblätter UV 9.4: Kryptographie

Stand: 13.12.2026 · Carsten Reinhardt, Rhein-Gymnasium Köln

## AB 1: Die Geheimbotschaft (Stunde 1)

**Situation:** Ihr wollt euch über einen Boten eine Nachricht schicken. Der Bote ist neugierig und liest alles. Nur eure Partnerin oder euer Partner soll die Nachricht verstehen.

**Aufgabe 1 (Partnerarbeit):** Erfindet ein eigenes Verfahren, mit dem ihr Nachrichten unleserlich machen könnt. Schreibt in Stichpunkten auf, wie euer Verfahren funktioniert. Zeigt diese Beschreibung niemandem.

**Aufgabe 2:** Verschlüsselt mit eurem Verfahren den Satz „WIR TREFFEN UNS NACH DER SCHULE AM KIOSK“. Schreibt nur das Ergebnis auf einen Zettel.

**Aufgabe 3 (Angriff):** Tauscht eure Zettel mit einem anderen Paar. Versucht, die fremde Nachricht zu entschlüsseln. Haltet fest:

- Was hat euch beim Knacken geholfen?
- Was hat es euch schwer gemacht?

**Aufgabe 4 (Nachdenken):** Stellt euch vor, der Bote hat eure Beschreibung aus Aufgabe 1 gefunden.

1. Ist eure Nachricht dann noch geheim? Begründet.
2. Wie müsstet ihr euer Verfahren ändern, damit es auch dann noch sicher ist, wenn der Bote weiß, *wie* ihr verschlüsselt?

**Fachbegriffe (nach der Besprechung ergänzen):**

| Begriff | Bedeutung |
| --- | --- |
| Klartext |  |
| Geheimtext |  |
| Verfahren |  |
| Schlüssel |  |

## AB 2: Die Skytale (Stunde 2)

Im antiken Sparta wickelte man einen Lederstreifen um einen Holzstab (die Skytale). Die Nachricht wurde längs des Stabs geschrieben. Abgewickelt zeigte der Streifen nur Buchstabensalat. Wer einen Stab gleicher Dicke besaß, konnte die Nachricht wieder lesen.

**Aufgabe 1 (Ausprobieren):** Wickelt einen Papierstreifen um einen Stift und schreibt eine kurze Nachricht darauf. Wickelt ihn ab und lasst euren Nachbarn versuchen, sie mit einem anders dicken Stift zu lesen. Was beobachtet ihr?

**Aufgabe 2 (Ohne Stab knacken):** Ein Bote wurde mit diesem Streifen abgefangen, ein Stab wurde nicht gefunden:

```
DINEEFNNRFTFABMRNEOUGGRERIGH
```

Auf dem Papier lässt sich ein Stab nachbauen: Passen um den Stab *n* Buchstaben, schreibt ihr den Geheimtext in Spalten mit je *n* Buchstaben untereinander und lest dann zeilenweise.

1. Probiert verschiedene Werte für *n* aus, bis ihr die Nachricht lesen könnt.
2. Schreibt den Klartext auf.

**Aufgabe 3 (Abkürzung finden):** Der Geheimtext hat 28 Buchstaben.

1. Was passiert beim Ausprobieren mit *n* = 3 oder *n* = 5?
2. Welche Werte für *n* kommen überhaupt infrage? Begründet mithilfe der Textlänge.
3. Wie viele Versuche braucht ein Angreifer also höchstens? Was bedeutet das für die Sicherheit der Skytale?

**Aufgabe 4 (Vergleich):** Zählt im Geheimtext und im Klartext, wie oft der Buchstabe E vorkommt. Was fällt euch auf? Erklärt, was bei der Skytale mit den Buchstaben passiert und was nicht.

**Merke:** Ein Verfahren, das nur die Reihenfolge der Buchstaben verändert, nennt man \_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_.

## AB 3: Caesar als Algorithmus (Stunde 3)

Julius Caesar soll seine Nachrichten verschlüsselt haben, indem er jeden Buchstaben durch den Buchstaben ersetzte, der im Alphabet drei Stellen weiter steht. Aus A wird D, aus B wird E.

| A | B | C | D | E | F | G | H | I | J | K | L | M | N | O | P | Q | R | S | T | U | V | W | X | Y | Z |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22 | 23 | 24 | 25 | 26 |

**Aufgabe 1:** Verschlüsselt das Wort „XYLOFON“ mit der Verschiebung 3. Welche Buchstaben machen dabei Schwierigkeiten? Wie habt ihr das Problem gelöst?

**Aufgabe 2 (Algorithmus formulieren):** Ein Roboter soll beliebige Nachrichten mit beliebiger Verschiebung *k* verschlüsseln. Er kennt nur die Nummern der Buchstaben aus der Tabelle. Schreibt eine genaue Handlungsanweisung (nummerierte Schritte oder Struktogramm). Denkt auch an Leerzeichen.

**Aufgabe 3 (Fehlersuche):** Mia hat folgenden Algorithmus geschrieben:

```
Für jeden Buchstaben der Nachricht:
  1. Bestimme die Nummer des Buchstabens.
  2. Addiere die Verschiebung k.
  3. Wenn die neue Nummer größer als 26 ist,
     ziehe 25 ab.
  4. Schreibe den Buchstaben mit der neuen Nummer auf.
```

Mia hat ihn mit „HALLO“ und *k* = 3 getestet. Das Ergebnis „KDOOR“ ist richtig.

1. Testet Mias Algorithmus mit „XYZ“ und *k* = 3. Vergleicht mit dem richtigen Ergebnis.
2. Erklärt, warum Mias Test mit „HALLO“ den Fehler nicht gefunden hat.
3. Korrigiert den Algorithmus.
4. Gebt drei Testfälle an, mit denen man einen Caesar-Algorithmus gut überprüfen kann. Begründet eure Auswahl.

**Aufgabe 4 (Umkehrung):** Wie muss der Algorithmus verändert werden, damit er entschlüsselt? Gibt es eine Verschiebung *k*, mit der man auch mit dem *Verschlüsselungs*algorithmus entschlüsseln kann?

## AB 4: Wie sicher ist Caesar? (Stunde 4)

**Aufgabe 1 (Vorhersage):** Bevor ihr anfangt: Schätzt, wie lange ihr braucht, um eine Caesar-Nachricht ohne Schlüssel zu knacken. Notiert eure Schätzung: \_\_\_\_\_\_\_\_ Minuten.

**Aufgabe 2 (Alle Schlüssel ausprobieren):** Diese Nachricht wurde mit einer unbekannten Verschiebung verschlüsselt:

```
ECPQQAFYVE TDE OPC LWEP MLSYSZQ
```

1. Wie viele verschiedene Verschiebungen gibt es überhaupt? Begründet.
2. Teilt die Verschiebungen in der Gruppe auf und probiert sie am ersten Wort aus. Ab wann reicht es, nur das erste Wort zu prüfen?
3. Notiert Klartext, Schlüssel und die tatsächlich benötigte Zeit. Vergleicht mit eurer Schätzung.

**Fachbegriffe:** Das Ausprobieren aller möglichen Schlüssel nennt man **Brute-Force-Angriff**. Die Menge aller möglichen Schlüssel ist der **Schlüsselraum**.

**Aufgabe 3 (Doppelt hält besser?):** Leon meint: „Ich verschlüssele erst mit Verschiebung 3 und das Ergebnis dann noch einmal mit Verschiebung 5. Das ist viel sicherer!“

1. Verschlüsselt „HALLO“ nach Leons Methode.
2. Verschlüsselt „HALLO“ einmal mit Verschiebung 8. Was fällt euch auf?
3. Beurteilt Leons Behauptung. Wie viele Versuche braucht ein Angreifer bei Leons Methode?

**Aufgabe 4 (Besser kombinieren):** Lea kombiniert anders: erst Skytale, dann Caesar.

1. Erklärt, warum diese Kombination im Gegensatz zu Leons Idee tatsächlich mehr Arbeit für einen Angreifer bedeutet.
2. Wie viele Versuche braucht ein Angreifer höchstens, wenn es 6 sinnvolle Stabdicken und 25 Verschiebungen gibt?

**Aufgabe 5 (Ausblick):** Ein Computer probiert eine Milliarde Schlüssel pro Sekunde. Wie lange braucht er für alle Caesar-Schlüssel? Was folgt daraus für ein sicheres Verfahren?

## AB 5: Häufigkeitsanalyse (Stunden 5 und 6)

### Teil A: Der Text verrät sich selbst

In deutschen Texten kommen Buchstaben unterschiedlich oft vor. Die häufigsten sind:

| Buchstabe | E | N | I | S | R | A | T |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Anteil (ca.) | 17 % | 10 % | 8 % | 7 % | 7 % | 7 % | 6 % |

**Aufgabe 1 (Vorhersage):** Warum könnte diese Tabelle beim Knacken einer Caesar-Nachricht helfen? Formuliert eine Vermutung, bevor ihr weiterarbeitet.

**Aufgabe 2 (Zählen):** Zählt in diesem Geheimtext die drei häufigsten Buchstaben. Teilt den Text in der Gruppe auf.

```
MRN BLQDUN QJC NRWNW WNDNW LXVYDCNAAJDV KNTXVVNW DWM JUUN
BLQDNUNARWWNW DWM BLQDNUNA MNA WNDWCNW TUJBBN MDNAONW RQW
JUB NABCN KNWDCINW MNA BLQUDNBBNU ODNA MNW AJDV URNPC RV
BNTANCJARJC DWM FRAM WDA JW UNQATAJNOCN JDBPNPNKNW FNA MRNBN
WJLQARLQC UNBNW TJWW QJC MRN QJNDORPTNRCBJWJUHBN ENABCJWMNW
```

**Aufgabe 3 (Knacken):** Bestimmt aus euren Zählergebnissen die Verschiebung und entschlüsselt die ersten beiden Zeilen. Wie viele Versuche habt ihr gebraucht? Vergleicht mit Brute Force.

**Aufgabe 4 (Grenzen):** Wendet dieselbe Methode auf diese beiden Geheimtexte an:

```
(a) JUUNB TUJA
(b) TXVV DV JLQC IDV BYXACYUJCI DWM KARWP MRA MXLQ MJB KDLQ VRC
```

1. Funktioniert die Methode? Wenn nicht: Wie seid ihr trotzdem zum Ziel gekommen?
2. Formuliert zwei Bedingungen, unter denen die Häufigkeitsanalyse gut funktioniert.

### Teil B: Viele Schlüssel = sicher?

Statt das Alphabet nur zu verschieben, kann man die Buchstaben beliebig vertauschen, z. B. A→Q, B→M, C→X …

**Aufgabe 5:** Wie viele Möglichkeiten gibt es, für A einen Ersatzbuchstaben zu wählen? Wie viele dann noch für B, für C …? Stellt einen Rechenausdruck für die Anzahl aller Schlüssel auf.

**Aufgabe 6:** Das Ergebnis ist ungefähr 400 000 000 000 000 000 000 000 000. Ein Computer probiert eine Milliarde Schlüssel pro Sekunde. Schätzt, ob er alle Schlüssel in einem Menschenleben ausprobieren kann.

**Aufgabe 7 (Widerspruch klären):** Trotz dieser riesigen Zahl wurden solche Geheimschriften schon vor über 1000 Jahren von arabischen Gelehrten geknackt. Erklärt diesen Widerspruch mithilfe von Teil A.

**Merke:** Ein großer Schlüsselraum ist \_\_\_\_\_\_\_\_\_\_\_\_\_\_, aber nicht \_\_\_\_\_\_\_\_\_\_\_\_\_\_ für Sicherheit.

## AB 6: Das Schlüsselproblem (Stunde 7)

Bei Skytale und Caesar müssen beide Seiten vorher denselben Schlüssel kennen. Doch wie kommt der Schlüssel sicher zu Person B, wenn der Bote alles mitliest?

**Aufgabe 1 (Problem erkennen):** Alina möchte Ben den Caesar-Schlüssel schicken. Sie kann ihn nur über den neugierigen Boten senden. Erklärt, warum sie den Schlüssel nicht einfach verschlüsseln kann.

**Rollenspiel (Gruppen zu dritt: Alina, Ben, Bote)**

Alina will Ben einen Zettel in einer Box schicken. Die Box hat Ösen für zwei Vorhängeschlösser.

- Alina hat ein Schloss mit Schlüssel, Ben hat ein anderes Schloss mit eigenem Schlüssel.
- Schlüssel dürfen niemals verschickt werden.
- Der Bote trägt die Box hin und her und öffnet sie, sobald sie unverschlossen ist.

**Aufgabe 2:** Entwickelt ein Vorgehen, mit dem der Zettel sicher bei Ben ankommt. Probiert es mit der Box aus. Haltet jeden Schritt in einer Tabelle fest:

| Schritt | Wer handelt? | Was passiert mit der Box? | Welche Schlösser hängen dran? |
| --- | --- | --- | --- |
| 1 |  |  |  |
| 2 |  |  |  |
| 3 |  |  |  |
| 4 |  |  |  |

**Aufgabe 3:** Wie oft wurde die Box transportiert? War sie bei jedem Transport verschlossen? Prüft es anhand eurer Tabelle.

**Aufgabe 4 (Abkürzung):** Ben hat eine Idee: „Ich verschicke vorab viele offene Schlösser an alle, die mir schreiben wollen. Den Schlüssel behalte ich.“

1. Wie läuft das Verschicken jetzt ab? Wie oft muss die Box transportiert werden?
2. Was kann der Bote mit einem offenen Schloss von Ben anfangen, was nicht?

**Übertragung:** Bei Messengern heißt Bens offenes Schloss **öffentlicher Schlüssel**, sein eigener Schlüssel **privater Schlüssel**. Wird eine Nachricht auf dem Handy des Absenders verschlossen und erst auf dem Handy des Empfängers geöffnet, spricht man von **Ende-zu-Ende-Verschlüsselung**.

**Aufgabe 5:** Der Messenger-Anbieter leitet die Nachrichten weiter, wie der Bote. Erklärt mit dem Bild der Schlösser, warum er die Inhalte bei Ende-zu-Ende-Verschlüsselung nicht lesen kann.

## AB 7: Privatsphäre heute (Stunde 8)

### Teil A: Was der Anbieter trotzdem weiß

Die Chats von Jonas sind Ende-zu-Ende-verschlüsselt. Der Anbieter kann die Inhalte nicht lesen. Er speichert aber, **wer wann mit wem** kommuniziert (Metadaten). Hier ein Auszug aus einer Woche:

| Tag | Uhrzeit | Kontakt | Art | Standort (ungefähr) |
| --- | --- | --- | --- | --- |
| Mo | 07:12 | Mama | Nachricht | Zuhause |
| Mo | 22:47 | Lena | 14 Nachrichten | Zuhause |
| Di | 16:30 | Fahrschule Meyer | Anruf, 3 min | Stadtmitte |
| Mi | 23:15 | Lena | Anruf, 52 min | Zuhause |
| Do | 10:05 | Praxis Dr. Schulz | Anruf, 2 min | Schule |
| Fr | 01:30 | Lena | 31 Nachrichten | Zuhause |
| Sa | 14:00 | Gruppe „Fußball U17“ | Nachricht | Sportplatz |
| So | 11:20 | Lena | Anruf, 1 min | Zuhause |
| So | 11:21 | Tim | Anruf, 40 min | Zuhause |

**Aufgabe 1:** Notiert mindestens fünf Vermutungen über Jonas, die man nur aus dieser Tabelle ziehen kann. Gebt jeweils an, auf welche Zeilen ihr euch stützt.

**Aufgabe 2:** Welche eurer Vermutungen wären Jonas unangenehm, wenn sie jemand Fremdes kennen würde? Begründet.

**Aufgabe 3:** Erklärt, warum die Aussage „Meine Chats sind verschlüsselt, also weiß niemand etwas über mich“ nicht stimmt. Nutzt dazu auch, was ihr in UV 9.3 über den digitalen Fußabdruck gelernt habt.

### Teil B: Wie sicher ist mein Passwort?

Ein Angreifer hat eine verschlüsselte Passwortdatei erbeutet und probiert 10 Milliarden Passwörter pro Sekunde aus.

**Aufgabe 4 (Vorhersage):** Ordnet die Passwörter ohne Rechnen nach ihrer Sicherheit: (a) 6 Kleinbuchstaben, (b) 8 Zeichen aus Klein-, Großbuchstaben und Ziffern, (c) 12 Zeichen aus Klein-, Großbuchstaben und Ziffern.

**Aufgabe 5 (Berechnen):** Berechnet für jedes Passwort die Anzahl der Möglichkeiten und die Zeit, die der Angreifer höchstens braucht. Nutzt den Taschenrechner.

| Passwort | Zeichen zur Auswahl | Länge | Anzahl Möglichkeiten | Höchstens benötigte Zeit |
| --- | --- | --- | --- | --- |
| (a) | 26 | 6 |  |  |
| (b) | 62 | 8 |  |  |
| (c) | 62 | 12 |  |  |

**Aufgabe 6:** Was bringt mehr Sicherheit: ein Zeichen mehr Länge oder mehr Zeichenarten? Begründet mit euren Zahlen.

**Aufgabe 7:** Das Passwort „Sommer2026!“ hat 11 Zeichen. Erklärt, warum es trotzdem schnell geknackt werden könnte. Formuliert eine eigene Regel für gute Passwörter und begründet sie.

## AB 8: Ein Generalschlüssel für Behörden? (Stunde 9)

**Fall:** In einem Land wird diskutiert, ob Messenger-Anbieter einen Generalschlüssel einbauen müssen. Mit ihm könnten Polizei und Geheimdienste bei Verdacht auf schwere Straftaten verschlüsselte Chats mitlesen. Befürworter verweisen auf Ermittlungen gegen Kriminelle, die Messenger nutzen. Kritiker warnen vor Risiken für alle Nutzerinnen und Nutzer.

**Aufgabe 1 (Argumente sammeln):** Sammelt Argumente für und gegen den Generalschlüssel. Jedes Argument soll sich auf etwas stützen, das ihr in dieser Reihe gelernt habt.

| Argument | Dafür oder dagegen? | Fachlicher Bezug (z. B. Schlüsselproblem, Brute Force, Kerckhoffs, Metadaten) |
| --- | --- | --- |
|  |  |  |
|  |  |  |
|  |  |  |
|  |  |  |

**Denkanstöße (bei Bedarf):**

- Bens Schloss aus AB 6 hätte nun einen zweiten Schlüssel. Wer könnte diesen Schlüssel stehlen, kopieren oder missbrauchen?
- Was wüssten Ermittler schon allein aus den Metadaten (AB 7)?
- Kriminelle könnten auf einen eigenen Messenger ohne Generalschlüssel ausweichen. Wen würde der Generalschlüssel dann noch betreffen?
- Gibt es Situationen, in denen schnelles Mitlesen Leben retten könnte?

**Aufgabe 2 (Positionslinie):** Stellt euch im Raum auf einer Linie zwischen „voll dafür“ und „voll dagegen“ auf. Begründet euren Platz mit eurem stärksten Argument. Hört euch die Gegenseite an.

**Aufgabe 3 (Urteil schreiben):** Schreibt ein begründetes Urteil (ca. 8–10 Sätze):

1. Eure Position in einem Satz.
2. Zwei Argumente mit fachlicher Begründung.
3. Das stärkste Gegenargument und warum es euch nicht umstimmt (oder doch teilweise).
4. Ein Fazit, das die Leitfrage „Geheim ist geheim?“ aufgreift.

## M1: Concept-Map „Geheimhaltung“ (Stunde 1 und 9)

**Teil 1 (Stunde 1, Bleistift):** Was weißt du schon über Geheimhaltung, Passwörter und Verschlüsselung?

1. Schreibe in 3 Minuten alle Begriffe auf, die dir einfallen. Denke an Handy, Messenger, Passwörter, Spiele, Filme und an UV 9.3 (digitaler Fußabdruck).
2. Suche für deine Begriffe zwei bis vier Oberbegriffe und ordne sie zu.
3. Zeichne eine Concept-Map: „Geheimhaltung“ steht in der Mitte, die Oberbegriffe darum herum. Verbinde die Begriffe mit Pfeilen und beschrifte jeden Pfeil mit einem Verb (z. B. „schützt“, „braucht“, „ist ein Beispiel für“).
4. Notiere zwei Fragen, auf die du in dieser Reihe eine Antwort finden möchtest.

> Meine Fragen: 1. \_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_ 2. \_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_

**Teil 2 (Stunde 9, andere Farbe):**

1. Ergänze deine Concept-Map um die neuen Fachbegriffe der Reihe: Klartext, Geheimtext, Schlüssel, Transposition, Substitution, Schlüsselraum, Brute Force, Häufigkeitsanalyse, öffentlicher und privater Schlüssel, Ende-zu-Ende-Verschlüsselung, Metadaten.
2. Streiche oder korrigiere, was du in Stunde 1 falsch gedacht hast.
3. Beantworte deine beiden Fragen aus Teil 1. Wenn eine Frage offen geblieben ist: Wo könntest du die Antwort finden?
4. Vergleiche: Welcher Teil deiner Map ist am stärksten gewachsen? Woran liegt das?

## M2: Mein Plan (Stunde 2, zu AB 2, Aufgabe 2)

Bevor du den Geheimtext knackst, plane dein Vorgehen. Nach der Aufgabe vergleichst du Plan und Wirklichkeit.

|  | Vorher: Mein Plan | Nachher: Was ist passiert? |
| --- | --- | --- |
| **Ziel:** Was will ich am Ende haben? |  |  |
| **Vorgehen:** Welche Schritte mache ich, in welcher Reihenfolge? |  |  |
| **Kontrolle:** Woran merke ich, dass ich auf dem richtigen Weg bin? Woran merke ich, dass ich falsch liege? |  |  |
| **Zeit:** Wie lange werde ich brauchen? | \_\_\_\_ min | \_\_\_\_ min |

**Nach der Aufgabe:**

1. An welcher Stelle bist du von deinem Plan abgewichen? Warum?
2. Welcher Schritt hat dir am meisten geholfen?
3. Vervollständige: „Beim nächsten Geheimtext prüfe ich zuerst …, weil …“

## M3: Partnerkorrekturbogen „Caesar-Algorithmus“ (Stunde 3)

Tauscht eure Algorithmen aus AB 3, Aufgabe 2. Prüft den Algorithmus eurer Partnerin oder eures Partners, indem ihr ihn **genau so ausführt, wie er dasteht** – wie ein Roboter, der nicht mitdenkt.

**Schritt 1: Testen.** Führt den Algorithmus mit diesen Eingaben aus und tragt das Ergebnis ein.

| Eingabe | Verschiebung | Ergebnis laut Algorithmus | Richtig? |
| --- | --- | --- | --- |
| ABC | 3 |  |  |
| XYZ | 3 |  |  |
| HALLO WELT | 1 |  |  |
| ZEBRA | 26 |  |  |
| Eigener Testfall: |  |  |  |

**Schritt 2: Kriterien prüfen.**

| Kriterium | erfüllt | teilweise | fehlt | Hinweis |
| --- | --- | --- | --- | --- |
| Jeder Schritt ist eindeutig (ein Roboter weiß immer, was zu tun ist). |  |  |  |  |
| Der Übergang von Z zu A ist richtig gelöst. |  |  |  |  |
| Leerzeichen und Satzzeichen werden behandelt. |  |  |  |  |
| Die Verschiebung k ist frei wählbar. |  |  |  |  |
| Die Darstellung ist übersichtlich (Struktogramm oder nummerierte Schritte). |  |  |  |  |

**Schritt 3: Rückmeldung.** Formuliert genau einen Tipp, mit dem der Algorithmus am meisten besser wird:

> Dein Algorithmus wird besser, wenn \_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_

**Schritt 4 (für die Autorin oder den Autor):** Überarbeite deinen Algorithmus. Erkläre in einem Satz, welcher Testfall dir den Fehler gezeigt hat und warum.

## M4: Welche Strategie passt? (Stunde 6, Metareflexion)

Du kennst jetzt mehrere Angriffsstrategien: Längenanalyse, Brute Force, Häufigkeitsanalyse und Musterwörter. Jetzt geht es darum, für jeden Geheimtext die passende zu wählen. Ihr müsst nicht alle Texte vollständig knacken. Wichtiger ist, dass ihr eure Strategiewahl begründet und überprüft.

```
Text 1:
KSF WB RSF DOIGS RSB GQVIZVCT JSFZOSGGH AIGG GWQV JCFVSF WA GSYFSHOFWOH
OPASZRSB RWSGS FSUSZ UWZH TISF OZZS YZOGGSB RSF AWHHSZGHITS IBR KWFR OP
RSA BOSQVGHSB ACBHOU GHFSBU YCBHFCZZWSFH KSF GWQV BWQVH ROFOB VOSZH
SFVOSZH SWBSB SWBHFOU

Text 2:
EIGG MIZILN BYCG

Text 3:
SUEENDACELGTETHSLTERTLSIURME

Text 4 (Expertentext):
BKH HLPAH SYMOLKMOA BKHPHL YLA INLBH JQL JKHWHS ONSBHLA GYOLHS CHPMOLKHZHS
NSB BHL ZQAH ZLYMOAH PKH NHZHL BKH ZHLCH RN BHE TQHSKC BHL XHKSB XKSC BHS
ZQAHS YZ NSB BKH CHWHOLAHS BHP XHKSBHP RYHOWAHS BKH RHKMOHS BHL SYMOLKMOA
PKH XYSBHS BKH OYHNXKCPAHS RHKMOHS NSB HLLKHAHS BYSS BKH TNLRHS IQHLAHL
BHL NSB BKH
```

**Schritt 1: Planen (10 min, allein).** Schau dir alle vier Texte an, ohne zu rechnen. Trage für jeden Text ein, welche Strategie du wählst und warum.

| Text | Was fällt mir am Text auf? (Länge, Wortlängen, Buchstaben …) | Meine Strategie | Begründung |
| --- | --- | --- | --- |
| 1 |  |  |  |
| 2 |  |  |  |
| 3 |  |  |  |
| 4 |  |  |  |

**Schritt 2: Bearbeiten (15 min, zu zweit).** Wählt mindestens zwei Texte aus. Nach 5 Minuten pro Text haltet ihr kurz inne:

- Komme ich mit meiner Strategie voran?
- Muss ich die Strategie wechseln? Wenn ja: Was hat mir gezeigt, dass sie nicht passt?

**Schritt 3: Auswerten (10 min).**

| Text | Gewählte Strategie | Hat sie funktioniert? | Gewechselt zu … | Warum? |
| --- | --- | --- | --- | --- |
|  |  |  |  |  |
|  |  |  |  |  |

1. Bei welchem Text lag deine Planung richtig, bei welchem nicht? Woran lag das?
2. Formuliere für jede Strategie eine Wenn-dann-Regel, z. B.: „Wenn der Text sehr kurz ist, dann …, weil …“
3. Text 4 hat etwa 400 Quadrillionen mögliche Schlüssel. Welche Strategie ist hier ausgeschlossen, welche hilft trotzdem?

**Schritt 4: Vergleich in der Klasse.** Verschiedene Paare stellen ihre Wege vor. Die gemeinsamen Regeln werden auf der Strategiekarte M5 gesammelt.

## M5: Strategiekarte „Geheimtexte knacken“

Die Karte wird in Stunde 6 gemeinsam ausgefüllt. Die erste Zeile ist ein Beispiel. Danach gehört sie in deinen Lernplan-Ordner.

**Erst hinschauen, dann wählen:** Wie lang ist der Text? Wie häufig ist der häufigste Buchstabe? Gibt es kurze Wörter mit 2 oder 3 Buchstaben?

| Strategie | So geht es | Passt, wenn … | Passt nicht, wenn … | Woran merke ich, dass ich wechseln sollte? |
| --- | --- | --- | --- | --- |
| Längenanalyse | Teiler der Textlänge bestimmen und als Stabdicke testen | … die Buchstaben ganz normal verteilt sind (viele E, N, R), aber keine Wörter erkennbar sind. | … der Text Leerzeichen und Wortgrenzen hat. | Keine Stabdicke ergibt lesbaren Text. |
| Brute Force |  |  |  |  |
| Häufigkeitsanalyse |  |  |  |  |
| Musterwörter |  |  |  |  |

**Meine wichtigste Erkenntnis aus Stunde 6:**

> ---

## M6: Selbstreflexionsbogen „Mein Urteil“ (Stunde 9, zu AB 8)

Prüfe dein Urteil aus AB 8, Aufgabe 3, bevor du es abgibst. Markiere im Text mit Farben, wo du die Kriterien erfüllst.

| Kriterium | Farbe im Text | erfüllt | teilweise | fehlt |
| --- | --- | --- | --- | --- |
| Meine Position steht klar in einem Satz am Anfang. | grün |  |  |  |
| Ich nenne mindestens zwei Argumente. | blau |  |  |  |
| Jedes Argument stützt sich auf einen Fachbegriff der Reihe (z. B. Schlüsselproblem, Brute Force, Kerckhoffs, Metadaten). | gelb |  |  |  |
| Ich nenne das stärkste Gegenargument und gehe darauf ein. | rot |  |  |  |
| Mein Fazit greift die Leitfrage „Geheim ist geheim?“ auf. | lila |  |  |  |
| Ich verwende Fachsprache korrekt. | – |  |  |  |

**Überarbeiten:** Welches Kriterium verbesserst du jetzt? Was änderst du konkret?

> ---

**Partnerblick (optional):** Eine Mitschülerin oder ein Mitschüler liest dein Urteil und kreuzt in derselben Tabelle an. Wo seid ihr euch nicht einig? Sprecht darüber.

**Rückblick auf die Reihe:**

1. Vergleiche deine Ampeln „Vorher“ und „Nachher“ im Lernplan. Wo hast du am meisten dazugelernt?
2. Welche Lernstrategie hat dir in dieser Reihe am meisten geholfen? Woran merkst du das?
3. Bei welcher Aufgabe warst du kurz davor aufzugeben? Was hat dir geholfen weiterzumachen?
4. Vervollständige: „Wenn ich das nächste Mal ein Thema lerne, will ich …, weil …“

## M7: Feedback zur Reihe (Stunde 9, anonym)

Deine Rückmeldung hilft, die Reihe für den nächsten Kurs zu verbessern. Kreuze an: 1 = trifft gar nicht zu, 4 = trifft voll zu.

| Aussage | 1 | 2 | 3 | 4 |
| --- | --- | --- | --- | --- |
| Die Aufgaben haben mich zum Nachdenken gebracht. |  |  |  |  |
| Die Aufgaben waren für mich nicht zu leicht und nicht zu schwer. |  |  |  |  |
| Ich wusste, was ich lernen sollte (Lernplan, Ich-kann-Liste). |  |  |  |  |
| Ich konnte oft selbst entscheiden, wie ich vorgehe. |  |  |  |  |
| Die Hilfen (Tippkarten, Strategiekarte) haben mir geholfen, ohne die Lösung zu verraten. |  |  |  |  |
| Ich weiß jetzt, welche Strategie zu welchem Problem passt. |  |  |  |  |
| Ich habe etwas gelernt, das ich außerhalb der Schule nutzen kann. |  |  |  |  |
| Fehler wurden im Unterricht als Chance zum Lernen genutzt. |  |  |  |  |

**Das war für mich am hilfreichsten:** \_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_

**Das sollte beim nächsten Mal anders sein:** \_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_

**Mein Tipp für die Lehrkraft:** \_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_\_

## M8: Gestufte Tippkarten (am Pult zum Ausdrucken und Ausschneiden)

Jede Karte hat drei Stufen. Nimm immer erst Stufe 1 und arbeite damit mindestens 3 Minuten weiter, bevor du die nächste Stufe holst. Stufe 1 gibt einen Strategiehinweis, Stufe 3 einen inhaltlichen Hinweis.

| Karte | Stufe 1: Strategie | Stufe 2: Richtung | Stufe 3: Inhalt |
| --- | --- | --- | --- |
| **T2** (AB 2, Skytale) | Was weißt du sicher über den Geheimtext? Zähle nach. | Wenn in jede Spalte *n* Buchstaben passen, müssen alle Spalten voll werden. Für welche Zahlen *n* geht das bei 28 Buchstaben? | Probiere *n* = 4: Schreibe DINE, EFNN, RFTF … als Spalten nebeneinander und lies die erste Zeile. |
| **T3** (AB 3, Fehlersuche) | Spiele den Algorithmus wie ein Roboter Schritt für Schritt durch, mit einem Buchstaben vom Ende des Alphabets. | X hat die Nummer 24. Welche Nummer liefert Mias Algorithmus für X + 3? Welche müsste herauskommen? | Nach 26 soll wieder 1 kommen: aus 27 wird 1, aus 28 wird 2. Welche Zahl muss man also abziehen? |
| **T5a** (AB 5, Aufgabe 2–3) | Teilt den Text in der Gruppe auf und führt eine Strichliste. Zählt nur Buchstaben. | Welcher Buchstabe ist im Deutschen am häufigsten? Wie viele Stellen liegt euer häufigster Buchstabe im Alphabet davon entfernt? | Der häufigste Buchstabe ist N. Von E bis N sind es 9 Stellen. |
| **T5b** (AB 5, Aufgabe 4) | Die Häufigkeitsanalyse führt zu Unsinn? Dann prüfe, ob ihre Voraussetzungen erfüllt sind. | Wie lang ist der Text? Muss in jedem deutschen Satz ein E vorkommen? | Probiere bei kurzen Texten alle Verschiebungen am ersten Wort aus. Suche bei Text (b) nach einem Wort mit 3 Buchstaben, das oft vorkommt (z. B. UND). |
| **T6** (M4, Strategiewahl) | Schau zuerst auf die Form des Textes, nicht auf einzelne Buchstaben: Länge, Leerzeichen, Wortlängen. | Text 3 hat keine Leerzeichen und viele E. Was bedeutet es, wenn der häufigste Buchstabe ein E ist? | Text 3 ist mit der Skytale verschlüsselt. Text 2 ist so kurz, dass sich nur Brute Force am ersten Wort lohnt. Bei Text 4 führen die häufigen Drei-Buchstaben-Wörter zum Ziel. |


---

Lösungen und Lösungshinweise stehen nicht im öffentlichen Repository. Sie liegen bei der Lehrkraft.
