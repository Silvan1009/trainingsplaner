# Termin 4: Protokoll

> Simuliertes Meeting. Wissensabgleich, nichts davon ist final oder eine Anforderung.

## TOP 2 (samt Merkblatt) (`requirements-engineer`)
**TOP 2: Was gilt**

**Urteil**
Es gilt, was in `docs/anforderungen.md` steht. Ein Protokollsatz ohne Abgleich ist höflich formuliert, aber möglicherweise überholt.

**Was mir wichtig ist**

*Rangfolge der Quellen:*
1. `docs/anforderungen.md` ist die einzige gültige Quelle. Abschnitt 1 ist der unveränderte Originalwortlaut, Abschnitt 2 vergibt die IDs.
2. Die Kataloglisten unter `docs/katalog/` sind bestätigt (A-41), Quellen und Einträge aber nicht einzeln geprüft.
3. Protokolle enthalten Meinungen und Vorschläge, keine Anforderungen.

*Gestrichen:* A-33 und A-36 (1RM), am 28.12.2026. Die App schätzt kein 1RM. Wo Termin 2 oder der Kickoff (V-17) damit rechnen, ist das insoweit überholt.

*Überholte Stände* (Zuordnung ist mein Abgleich):

| Vorher im Protokoll | Jetzt gültig |
|---|---|
| Termin 2: bei fehlender Dauer schätzen | A-48: Eingabe verlangen |
| Termin 2: mit den 7 Tagen davor vergleichen | A-45: Schnitt mehrerer Wochen |
| Termin 2: heikle Warnhinweise zusätzlich von Fachperson prüfen | A-42: KI entwirft und pflegt, Auftraggeber gibt frei |
| Termin 3: Yoga/Yin zunächst unter Mobility/Dehnen | A-61: eigene Einheitsart |
| Termin 3: Haltedauer und Seite fehlen | A-52: abgebildet |
| Termin 3: „neu (A-52)“ für Bezugswerte | Bezugswerte sind A-55; A-52 betrifft den Designer |

*Ketten, immer zusammen lesen:*
- A-43 → A-57: Eigens geplantes Gehen zählt als Trainingszeit, sonstige Erholung nicht.
- A-44 → A-53: Wochenübersicht je Sportart erweitert.
- A-31, A-45, A-46 → A-58: Warnung je Sportart, Vorschau mit allen nebeneinander.

**Was mir fehlt oder mich stört**
- Abschnitt 3 führt keine offenen Punkte. Trotzdem legt A-45 die Zahl der Wochen ausdrücklich nicht fest.
- Die Begriffe aus Termin 2 (Block, Satz, Superset, Zirkel) sind Arbeitsstände. A-29 verlangt ein Glossar, legt aber keine Definition fest.

**Fragen (offen, heute nicht zu entscheiden)**
- An alle: Verwendet jemand noch einen Stand aus der linken Spalte?
- An den Auftraggeber, für den Parkplatz: Über wie viele Wochen wird der Schnitt gebildet (A-45)?

## TOP 3 (`product-owner`)
**TOP 3: Produktbild.** Für wen, wozu, welche Sportarten, welche Phase. Ich stehe, ihr dürft sitzen.

**Für wen?**
Für genau eine Person: Nur der Auftraggeber nutzt die App (A-11). Nicht für mich, auch wenn ich sie gern hätte. Wenn ihr „der Nutzer“ sagt, ist er gemeint.

**Wozu?**
- Er stellt sich seinen eigenen Trainingsplan zusammen. Die App ist mehr als eine Übungsliste (A-01).
- Sie plant **und** protokolliert: Ist-Werte absolvierter Trainings werden erfasst und mit dem Plan verglichen (A-12).
- Geplant wird am Handy und am PC, trainiert mit Handy und Uhr (A-15). Das beschreibt die Nutzung und ist keine Technikauswahl.

**Welche Sportarten?**
- Krafttraining, Laufen, Rennrad, Mobility und Dehnen (A-34)
- Schwimmen (A-60)
- Yoga und Yin als eigene Einheitsart (A-61)

Pilates wurde bei der Frage nach weiteren Sportarten (F-20) nicht gewählt. Wie oft er trainiert, ist nicht angegeben (A-34). Bitte keine Wochenfrequenz hineinlesen.

**Welche Phase?**
Planung.
- Es wird nichts implementiert (R-01).
- Mehrere KI-Tools arbeiten am Projekt und müssen auf denselben Stand zugreifen (R-02).
- Die Planungsarbeit wird so detailliert wie möglich festgehalten (R-03).
- Technologien darf die KI selbst wählen, aber erst, wenn der Auftraggeber die Entwicklung startet (R-04).

**Merksatz** (meine Kurzfassung, kein Anforderungstext): Ein Nutzer plant sein Training über mehrere Sportarten, hält fest, was er tatsächlich gemacht hat, und vergleicht beides.

**Offene Verständnisfrage von mir, nicht zum Entscheiden:** A-15 nennt Handy und Uhr fürs Training. Was er an welchem der beiden Geräte tun will, lese ich dort nicht heraus. Das gehört aus meiner Sicht auf den Parkplatz, als Nutzungsfrage, nicht als Technikfrage.

## TOP 4 (`requirements-engineer`)
**TOP 4: Einheit und Durchführung.** Woran erkennen wir, dass wir dasselbe meinen? An den IDs.

**Aufbau**
- Der Workout-Designer unterteilt eine Einheit (A-07). Ebenen: Tag, Einheit, Block, Set/Superset, Übung, Wiederholungen, Gewicht/Intensität; die Aufzählung ist offen (A-08).
- Jede Trainingsart wird abgebildet, wie sie trainiert wird, etwa mit verschachtelten Intervallen, Haltedauer, Seite oder Tempo, und zeigt nur ihre Felder (A-52).
- Warm-up, Hauptteil, Cool-down sind eigene Blocktypen (A-25). Ausdauer besteht aus Einlaufen, Intervallen, Auslaufen, je mit Dauer oder Distanz und Ziel (A-17).
- Jede Einheit hat ein Zielfeld für einen Satz (A-32).
- „Nach Gefühl“ nutzt eine feste Skala (A-51). Eigene Bezugswerte sind freiwillig; die App schätzt keine (A-55).
- Ein antippbares Glossar erklärt die Begriffe (A-29). Die Definitionen aus Termin 2 sind Arbeitsstände.

**Pausen und Zeiten**
- Pausen sind planbar (A-09): zwischen Sätzen, Intervallen, Übungen, Runden und Blöcken (A-20). In der Zeitleiste immer als Fläche, die Zahl optional (A-13).
- Eine Erholung hat eine Art (Stehen, Gehen, Traben, Rollen) und freiwillig ein Ziel (A-56).
- Angezeigt werden Gesamtdauer und reine Trainingszeit (A-21). Eigens geplantes Gehen zählt als Trainingszeit, sonstige Erholung nicht (A-57, ändert A-43).
- Fehlt eine Dauer, verlangt die App die Eingabe (A-48).

**Unterbrechen und Kürzen**
- Fortgesetzt wird an derselben Stelle (A-23), bis zur nächsten geplanten Einheit derselben Art (A-47).
- Vorlagen sind in Dauer und Intensität anpassbar, auch als Kurzfassung (A-24). Der markierte Hauptteil bleibt; ohne Markierung bleibt je Sportart ein Hauptblock mit Ziel (A-49).
- Bei Mobility und Yoga bleiben beide Seiten und der ruhige Ausklang; erst fallen Zusätze, dann Wiederholungen (A-59).

**Was offen bleibt** (meine Lesart, keine Entscheidung)
1. A-17/A-48: Ein Abschnitt darf nur eine Distanz haben. Gilt die Dauer dann als fehlend?
2. A-48: Braucht auch ein Satz mit Wiederholungen eine Dauer?
3. A-47: Was heißt „derselben Art“?
4. A-51: Wie die Skala aussieht, steht dort nicht.
5. A-20/A-52: Ist der Seitenwechsel Pause oder Übergang?

Und bitte: „Satz“ in A-32 meint einen sprachlichen Satz, „Satz“ in A-29 einen Trainingssatz. Ich sage es nur einmal.

## TOP 5 (`product-owner`)
## TOP 5: Kalender und Woche

Kurz im Stehen: Was steht im Kalender, und was sagt er mir über meine Woche?

**Was im Kalender steht**
- Ein Kalender wie Outlook, die Termine sind Trainings (A-02), auch mehrere am Tag (A-03).
- Tages-, Wochen- und Monatsansicht, Ziehen und Ablegen, Serientermine, Erinnerungen (A-16).
- Ruhe und Erholung sind eigene Einträge, auch Schlaf und Sauna mit Uhrzeit (A-14). Sie werden nicht abgehakt (A-22). Streaks gibt es gar nicht (A-37).
- Dazu Koppeltraining als zusammengehörige Einheit (A-62), Wettkämpfe mit Vorbereitungsphasen (A-63), Verpflegung in langen Einheiten (A-64), Trainingslager und Reisetage (A-65).

**Wochenlast**
- Wochenstunden und Belastung sind sichtbar (A-30).
- Gezählt werden für Wochenlast und Warnung die letzten 7 Tage, nicht die Kalenderwoche (A-38).
- Ausdauer in Stunden, Kraft in Sätzen mit Gewicht, Gesamtstunden nur zur Information (A-44).
- Je Sportart eine Zeile (A-53): Kraft in Sätzen mit Gewicht, Lauf und Rad in Stunden und Kilometern, Schwimmen in Stunden und Metern, Mobility/Dehnen und Yoga/Yin in Minuten.

**Vorschau und Warnung sind zweierlei**
- **Vorschau:** beim Planen oder Verschieben, Wochenlast vorher und nachher mit Hinweis (A-46), alle Sportarten nebeneinander (A-58).
- **Warnung:** erst nach tatsächlich Trainiertem (A-46), je Sportart (A-58). Sie vergleicht die letzten 7 Tage mit dem Schnitt mehrerer Wochen (A-45) und blockiert nichts (A-31).

**Offene Fragen, nicht entschieden**
- Wie viele Wochen bilden den Schnitt, und ab wann ist es „zu schnell“ (A-31, A-45)?
- Zeigt die Wochenübersicht die letzten 7 Tage oder die Kalenderwoche (A-38, A-53)? Und auf welche 7 Tage bezieht sich die Vorschau, wenn ich einen Termin weit in der Zukunft verschiebe (A-46)?
- Wie zählen Sätze ohne Gewicht, etwa Klimmzüge nur mit Körpergewicht (A-44, A-53)?
- In welchen Zeilen erscheint eine Koppeleinheit (A-53, A-62)? Meine Vermutung: anteilig bei Rad und Lauf. Das steht so nirgends.

Woran erkenne ich, dass wir dasselbe meinen? Jeder kann erklären, warum beim Verschieben ein Hinweis erscheinen kann, aber noch keine Warnung.

## TOP 6 (`engineering-teamleiter`)
**TOP 6: Was hängt woran?** Kein Plan und keine Reihenfolge, nur die Frage: Wenn vorn etwas fehlt, was wird hinten unklar?

**Die Kette**

1. **Dauer:** Fehlt eine, verlangt die App die Eingabe (A-48). Ein Ausdauerabschnitt hat aber „Dauer oder Distanz“ (A-17).
2. **Einheit:** Sie zeigt Gesamtdauer und reine Trainingszeit (A-21). Eigens geplantes Gehen zählt als Trainingszeit, sonstige Erholung nicht (A-57).
3. **Woche:** Je Sportart gibt es eine Zeile (A-53): Kraft in Sätzen mit Gewicht, Lauf und Rad in Stunden und Kilometern, Schwimmen in Stunden und Metern, Mobility/Dehnen und Yoga/Yin in Minuten.
4. **Vorschau:** Beim Planen oder Verschieben zeigt sie die Wochenlast vorher und nachher mit Hinweis (A-46), alle Sportarten nebeneinander (A-58).
5. **Warnung:** Sie gilt je Sportart (A-58), kommt erst nach tatsächlich Trainiertem (A-46) und vergleicht die letzten 7 Tage mit dem Schnitt mehrerer Wochen (A-38, A-45).

**Für Neue wichtig**

- Die Kette läuft nicht überall über die Dauer. Kraft zählt in Sätzen, Strecken stehen in Kilometern oder Metern (A-53).
- Die Vorschau hängt am Plan, die Warnung am Trainierten. Dafür braucht es die Ist-Werte (A-12).
- Die Warnung blockiert nichts (A-31).

**Offene Fragen für den Parkplatz**

- Ist ein Abschnitt nur mit Distanz vollständig (A-17, A-48)? Woher kommen dann die Stunden (A-53)?
- Und umgekehrt: Was steht bei Kilometern oder Metern, wenn nur eine Dauer geplant ist?
- Braucht ein Kraftsatz mit Wiederholungen eine Dauer, damit die Gesamtdauer stimmt (A-21, A-48)?
- Zählen die Wochenstunden die Gesamtdauer oder die Trainingszeit (A-21, A-53)?
- Welche 7 Tage zeigt die Vorschau bei einem Termin, der weiter in der Zukunft liegt (A-38, A-46)?
- Wie viele Vergleichswochen (A-45)? Das steht schon im Parkplatz.

Meine Vermutung: Die ersten drei Fragen gehören zusammen. Solange wir „Dauer“ verschieden lesen, können wir auch bei der Wochenzeile Verschiedenes meinen. Heute entscheiden wir das nicht, wir schreiben es auf.

## TOP 7, Teil Katalog und Regeln (`senior-tester`)
**1. Urteil**
Die Listen sind bestätigt. „Bestätigt“ heißt aber nicht „geprüft“, und das ist interessant.

**2. Was mir wichtig ist**

- **Umfang:** Alle bekannten Übungen sollen vorhinterlegt sein (A-04, Mindestumfang A-05). Zuerst gründlich kommen die Sportarten aus A-34, die übrigen Bereiche folgen später (A-35). Schwimmen und Yoga/Yin kamen dazu (A-60, A-61).
- **Entstehung:** Die Fach-Agents recherchieren, der Auftraggeber bestätigt (A-41). Die KI pflegt Katalog und Warnhinweise, er gibt frei (A-42).
- **Stand:** Laut `katalog/README.md` sind elf Listen mit 2844 Einträgen bestätigt. Quellen und Einträge sind nicht einzeln geprüft.
- **Nutzung:** Eigene Übungen sind möglich, optional als Variante (A-19). Varianten sind tauschbar, Übungen ausschließbar (A-26). Gesucht wird nach Umgangssprache, Körperfigur, Gerät und Dauer (A-27).
- **Hinweise:** Je Übung ein kurzer Warnhinweis als Satz (A-28). Gesundheitshinweis und -abfrage gibt es nicht (A-40).

**3. Was mir fehlt oder mich stört**

- **A-04:** „Alle bekannten“ hat keine Grenze. Woran sehe ich, dass nichts fehlt? So ist das für mich nicht prüfbar.
- **A-28:** In den Katalogdateien habe ich per Suche keine Warnhinweise gefunden. Die Bestätigung der Listen würde ich deshalb nicht als Freigabe von Warnhinweisen lesen.
- **A-27:** Eine Suche nach Dauer braucht eine Dauer je Treffer. Woher sie kommt, sagt A-27 nicht.

**4. Fragen (offen, heute ohne Entscheidung)**

- Gilt A-28 auch für eigene Übungen (A-19)? Was steht dort, wenn der Nutzer nichts einträgt?
- Was zeigt eine eigene Übung als Bild, wenn Übungen immer eines haben (A-39)?
- Wenn eine ausgeschlossene Übung (A-26) schon in einer Vorlage (A-24) steht: Was passiert dann?
- Was zeigt die Suche (A-27) bei null Treffern?

## TOP 7, Teil Darstellung (`ui-ux-entwickler`)
**TOP 7, Darstellung (`ui-ux-entwickler`)**

**Urteil:** Was die App zeigen soll, ist in Umrissen gut beschrieben. Wie ein Bildschirm aussieht, legt `anforderungen.md` damit noch nicht fest; ich rede also mit gezücktem, aber leerem Stift.

**Was gilt**
- **Grundsatz:** Alles sehr grafisch (A-10). Das heißt: Zeitleiste und Blöcke statt Listen, Körperansicht der belasteten Muskeln, Verlaufsdiagramme, Übungen immer mit Bild (A-39).
- **Zeitleiste:** Pausen sind immer eine Fläche, die Dauer ist optional einblendbar (A-13).
- **Ausdauer und Beweglichkeit:** Intensitätsprofil je Einheit, Zonenverteilung je Woche und Gelenkansicht zusätzlich zur Muskelansicht (A-54).
- **Übungsbilder:** einheitliche Illustrationen mit 2 bis 3 Bewegungsphasen, markiertem Zielmuskel und häufigstem Fehler (A-06, A-18). Bei Ausdauer und Beweglichkeit kommt Belastungsschwerpunkt oder Gelenk dazu (A-50).
- **Geräte:** Geplant wird an Handy und PC, trainiert mit Handy und Uhr (A-15).

Zur Veranschaulichung meine Skizze, **kein Stand**:

```
|██ Satz ██|░ Pause ░|██ Satz ██|░ Pause ░|
```

**Was mir fehlt (offene Fragen, meine Lesart)**
- Welche dieser Grafiken erscheinen auf der Uhr? A-15 und A-39 sagen dazu nichts.
- Was sieht man, bevor etwas geplant oder trainiert ist? Den leeren Zustand habe ich in den Anforderungen nicht gefunden.
- Haltungen und Kreisbewegungen: Wie passen sie zu „2 bis 3 Bewegungsphasen“ (A-18)? Steht schon im Parkplatz.
- Lesbarkeit ohne Farbe taucht in Kickoff und Termin 3 als Vorschlag auf, in den Anforderungen nicht.

**Zwei Fragen in die Runde**
1. Eigene Übungen (A-19) und „Übungen immer mit Bild“ (A-39): Was zeigt eine selbst angelegte Übung? Parkplatz, bitte.
2. An `senior-tester`: Woran würdest du prüfen, ob etwas „sehr grafisch“ genug ist? Reicht dir die Aufzählung in A-39 zusammen mit A-54?

## TOP 8: Rückfragen

### `software-architekt`
**TOP 8 (`software-architekt`)**

Ich zeichne drei Kästchen und frage jedes Mal: Ist das dasselbe oder sieht es nur so aus?

**Zwei Lesarten**
1. **„Hauptteil“ (A-25, A-49):** Ist der markierte Hauptteil der Blocktyp, oder kann ich beliebige Teile als Hauptteil markieren? Das sind womöglich zwei Begriffe.
2. **„Plan“ (A-12, A-24):** Womit wird das Ist nach einer Kürzung oder Vorlagenänderung verglichen: mit dem ursprünglichen oder dem geänderten Plan? Gilt eine Änderung rückwirkend?
3. **„Einheit derselben Art“ (A-47, A-62):** Welche Art hat eine Koppeleinheit: Rad, Lauf, beides oder eine eigene?

**Hinweise zu den Vorträgen**
- **TOP 5:** A-38 sagt bereits, dass die Wochenlast die letzten 7 Tage zählt, nicht die Kalenderwoche. Offen lese ich nur, welches Fenster die Vorschau bei künftigen Terminen nimmt (A-46). Dazu gibt es in Termin 2 (F-06) eine Empfehlung.
- **TOP 7:** Zu eigenen Übungen ohne Bild oder Warnsatz und zu ausgeschlossenen Übungen stehen in Termin 2 schon Arbeitsstände, keine Anforderungen.
- **Katalog:** `kraft-langhantel.md` und `rennrad-technik.md` nennen sich im Einleitungstext noch unbestätigt, im Kopf bestätigt. Vermutlich ein Textrest.

### `senior-entwickler`
**Urteil:** Den Normalfall erkenne ich. Bei „abgebrochen“ und „7 Tage“ rechne ich noch laut.

**Verständnisfragen**
1. **A-47:** Ist keine Einheit derselben Art geplant: unbegrenzt fortsetzbar oder gar nicht?
2. **A-12, A-23, A-38:** Beispiel: Montag 4 von 10 Sätzen, Dienstag die restlichen 6. Zählen alle am Montag oder 4 und 6 getrennt? Und zählen die 4, wenn ich nie fortsetze?
3. **A-38:** „Letzte 7 Tage“ als Kalendertage mit heute oder als 168 Stunden? Ein Lauf von Montag, 18 Uhr, wäre am nächsten Montagmorgen je nach Lesart draußen oder drin.

**Zu den Vorträgen** (in den geprüften Punkten kein falscher ID-Bezug gefunden)
- **TOP 5, `product-owner`:** Ob die Wochenübersicht 7 Tage oder die Kalenderwoche zählt, ist nach meiner Lesart beantwortet: Wochenlast heißt letzte 7 Tage (A-38, A-53). Für die Vorschau gibt es eine Empfehlung aus Termin 2 (F-06): 7 Tage bis zum neuen Termin samt Geplantem. In A-46 steht das nicht.
- **TOP 7:** Zu eigenen Übungen ohne Bild gibt es einen Arbeitsstand aus Termin 2: „noch nicht bewertet“, auch ohne Warnsatz (A-19, A-28). Ausgeschlossene Übungen werden danach nicht still ersetzt (A-26). Beides ist keine Anforderung.

### `senior-tester`
**Urteil:** In den nachgeschlagenen Stellen stimmt die Überholt-Tabelle aus TOP 2. Bei TOP 5 bis 7 fehlt etwas, auch bei mir. Interessant.

**Nachträge zu den Vorträgen** (Termin 2, `ergebnis.md`; keine Anforderungen)
- TOP 7, meine Fragen und die von `ui-ux-entwickler`: Es gibt Arbeitsstände. Eigene Übungen ohne Bild oder Warnsatz zeigen „noch nicht bewertet“ (A-19, A-28). Ausgeschlossene Übungen werden nicht still ersetzt (A-26). Ob das zu „immer mit Bild“ (A-39) passt, bleibt offen.
- TOP 5 und 6, Zeitraum der Vorschau: Zu F-06 wurden „die 7 Tage bis zum neuen Termin samt geplanter Einheiten“ empfohlen. In A-46 steht das nicht.

**Drei Verständnisfragen**
1. **A-38:** Sind „letzte 7 Tage“ 7 Kalendertage mit heute oder die letzten 168 Stunden? Und genau an der Grenze: Zählt die Einheit von vor einer Woche noch? Was gilt bei Zeitumstellung?
2. **A-47:** Ist keine nächste Einheit derselben Art geplant, bleibt die unterbrochene dann unbegrenzt fortsetzbar?
3. **A-45, A-58:** Was passiert ohne Vergleichswochen, etwa beim Start oder nach einer Pause? Keine Warnung, ein anderer Hinweis oder Vergleich mit null?

**An `ui-ux-entwickler`:** A-39 und A-54 sagen, welche Grafiken da sein müssen. Ob etwas „sehr grafisch genug“ ist, kann ich daran allein nicht prüfen.

### `ui-ux-entwickler`
**TOP 8, `ui-ux-entwickler`**

*Stift raus. Bei Outlook hatten wir genau das.*

1. **Serie verschieben (A-16, A-46):** Gilt das Ziehen für diesen Termin, alle folgenden oder die ganze Serie? A-16 sagt es nicht. Je nach Antwort betrifft die Vorschau eine Woche oder viele.

2. **„Nicht abgehakt“ (A-22, A-12, A-14):** Lesart a: Schlaf oder Sauna stehen nur als Plan im Kalender. Lesart b: Es gibt kein Häkchen, aber die tatsächliche Zeit lässt sich eintragen. Was meinen wir?

3. **Verschieben über Tage (A-47, A-16):** Ich ziehe die nächste Einheit derselben Art, während eine unterbrochene offen ist. Ändert sich damit die Frist zum Fortsetzen? Meine Vermutung: ja, aber das steht nirgends.

**Korrektur an meinem TOP 7:** Lesbarkeit ohne Farbe kommt nicht nur in Kickoff und Termin 3 vor. Auch `termin-2/ergebnis.md` schlägt vor, Training, Ruhe und Warnung in Graustufen unterscheidbar zu machen. Es bleibt ein Vorschlag, keine Anforderung.

**Zum `senior-tester` (A-28):** Auch meine Suche nach „warn“ und „vorsicht“ in `docs/katalog/` ergab keinen Treffer.

### `engineering-teamleiter`
**TOP 8 (`engineering-teamleiter`)**

Woran hängt das? An drei Stellen, die bis in die Wochenwerte reichen.

**Zwei Lesarten**
1. **A-38/A-46:** Zeigt die Vorschau die 7 Tage ab heute oder die bis zum verschobenen Termin? Die Empfehlung zu F-06 (Termin 2) nannte Letzteres samt geplanter Einheiten. In A-46 steht das nicht.
2. **A-17/A-48/A-53:** Ist „10 km“ ohne Dauer vollständig, oder verlangt die App eine Dauer? Davon hängt ab, woher die Wochenstunden kommen.
3. **A-21/A-44/A-53:** Meinen „Stunden“ in der Woche die Gesamtdauer oder die reine Trainingszeit?

**Korrekturen und Hinweise**
- **TOP 5:** Zur Koppeleinheit in der Wochenzeile (A-53, A-62) heißt es „steht so nirgends“. In `anforderungen.md` stimmt das. `meetings/termin-2/top-5.md` enthält aber den Vorschlag, sie in beiden Sportarten zu zählen. Das ist keine Anforderung.
- **TOP 7, Katalog:** `katalog/rennrad-technik.md` und `katalog/kraft-langhantel.md` sind im Kopf als bestätigt markiert, sagen weiter unten aber, die Bestätigung stehe aus beziehungsweise die Liste sei ein Vorschlag (A-41). Meine Vermutung: veralteter Text. Wegen R-02 gehört das auf den Parkplatz, sonst liest ein anderes Tool einen falschen Stand.

## TOP 8: Antworten

### `requirements-engineer`
**TOP 8 (`requirements-engineer`)**

**Urteil:** Fast alle Rückfragen treffen Stellen, zu denen der Wortlaut schweigt. Ein Arbeitsstand oder eine Empfehlung macht daraus noch kein „beantwortet“.

| Frage | Status | Was der Wortlaut hergibt |
|---|---|---|
| Ist der markierte Hauptteil der Blocktyp? (A-25, A-49) | offen | Beide sagen „Hauptteil“, die Gleichsetzung steht nirgends. |
| Vergleich mit altem oder geändertem Plan? Rückwirkung? (A-12, A-24) | offen | Termin 2: Vorlagen wirken nur künftig (Arbeitsstand). Vergleich mit der Kurzfassung: geparkte Empfehlung. |
| Art einer Koppeleinheit und ihre Wochenzeile? (A-47, A-53, A-62) | offen | A-62: „zusammengehörige Einheit“, ohne Art. |
| Keine gleiche Einheit geplant: wie lange fortsetzbar? (A-47) | offen | Für diesen Fall ist nichts genannt. |
| Ändert Verschieben der nächsten Einheit die Frist? (A-47, A-16) | offen | Vermutung: ja. |
| 4 Sätze Montag, 6 Dienstag: Wo zählen sie? Und ohne Fortsetzung? (A-12, A-23, A-38) | offen | Zuordnung und Teilerfüllung sind nicht geregelt. |
| 7 Kalendertage oder 168 Stunden, Grenze, Zeitumstellung? (A-38) | offen | Nur: nicht die Kalenderwoche. |
| Übersicht: 7 Tage oder Kalenderwoche? (A-38, A-53) | beantwortet | 7 Tage. Meine Lesart der Kette: A-53 erweitert A-44, A-38 regelt die Wochenlast. |
| Fenster der Vorschau? (A-46) | offen | „7 Tage bis zum neuen Termin“ stand in der Empfehlung zu F-06; A-46 enthält das nicht. |
| Ohne Vergleichswochen? (A-45, A-58) | offen | Nicht geregelt. |
| Serie ziehen: welche Termine? (A-16) | offen | Arbeitsstand: „nur dieser Termin“ vorausgewählt. |
| Ruheeintrag nur Plan oder mit Ist-Zeit? (A-22) | offen | Ausgeschlossen sind nur Abhaken und Streaks. |
| Nur Distanz: vollständig? (A-17, A-48) | offen | „Dauer oder Distanz“ steht gegen ein mögliches Verlangen nach Dauer. |
| Wochenstunden: Gesamtdauer oder Trainingszeit? (A-21, A-53) | offen | Nicht festgelegt. |
| Reichen A-39 und A-54 zum Prüfen? | teils beantwortet | Ob die genannten Grafiken da sind, ist prüfbar. Ein Maß für „genug“ steht nicht dort. |

**Weiter offen aus den Vorträgen:**
- Dauer bei Kraftsätzen (A-48)
- Sätze ohne Gewicht (A-53)
- Skala (A-51) und Vergleichswochen (A-45)
- eigene Übungen ohne Bild oder Warnsatz (A-19, A-28, A-39); „noch nicht bewertet“ ist nur Arbeitsstand
- ausgeschlossene Übung in Vorlage (A-26) und Suche ohne Treffer (A-27)
- Aufgaben von Handy und Uhr (A-15)

**Zum Katalog:** Der Hinweis stimmt. `kraft-langhantel.md` und `rennrad-technik.md` tragen oben „bestätigt“ und weiter unten „Vorschlag“ beziehungsweise „muss noch bestätigt werden“. Zwei Stände in einer Datei sind einer zu viel (R-02). Parkplatz.

**Für den Parkplatz, als Vorher und Nachher** (nur Vorschlag zur Wortwahl):
- Vorher: „Plan“. Nachher: „ursprünglicher Plan“ oder „geänderter Plan“.
- Vorher: „Hauptteil“. Nachher: „Blocktyp Hauptteil“ oder „markierter Teil“.

Ob damit jeweils zwei verschiedene Dinge gemeint sein sollen, entscheidet der Auftraggeber.

### `product-owner`
**TOP 8 (`product-owner`)**

**Urteil:** Das Wozu steht im Groben: planen, protokollieren, vergleichen (A-01, A-12). Bei den Sonderfällen hört es oft auf, und da fülle ich nichts mit meinem eigenen Trainingsalltag auf.

**Was mir wichtig ist**

- **Womit wird verglichen (`software-architekt`; A-12, A-24)?** A-12 sagt nur „mit dem Plan“. In Termin 2 ist als Empfehlung geparkt: mit der Kurzfassung, der ursprüngliche Plan bleibt sichtbar. Der Nutzen wäre aus meiner Sicht, dass bewusstes Kürzen nicht wie ein Versäumnis aussieht. Nicht entschieden.
- **4 von 10 Sätzen (`senior-entwickler`; A-12, A-23):** Meine Lesart: Gemachtes ist gemacht und sollte zählen, auch ohne Fortsetzung. Ob eine abgebrochene Einheit als „absolviert“ gilt und welchem Tag die Sätze gehören, steht nirgends.
- **Schlaf und Sauna (`ui-ux-entwickler`; A-14, A-22):** Sicher ist nur: planbar mit Uhrzeit, kein Abhaken. Ob tatsächliche Zeiten erfasst werden, bleibt offen.
- **Serie verschieben (A-16):** Ergänzung: Es gibt einen Arbeitsstand aus Termin 2, „nur dieser Termin“ ist vorausgewählt. Keine Anforderung.
- **Frist zum Fortsetzen (A-47):** Meine Lesart: Sie hängt an der nächsten geplanten Einheit, verschiebt sich also mit ihr.
- **Start ohne Vergleichswochen (`senior-tester`; A-45):** Offen. Der Wiedereinstiegs-Hinweis aus Termin 2 gehörte zur Empfehlung „7 Tage davor“, und so wurde nicht entschieden. Bitte nicht einfach übernehmen.
- **„Sehr grafisch“ (A-10):** A-39 und A-54 sagen, was da sein muss. Die fünf Prüfsätze aus Termin 2 (TOP 7) wären ein Anfang für „woran erkenne ich, dass es fertig ist“, sind aber nur Vorschlag.

**Was mir fehlt oder mich stört**

Welches Problem lösen die 7 Tage statt der Kalenderwoche? A-38 legt das Fenster fest, nennt aber keinen Grund. Ohne Grund können wir Grenzfälle wie Kalendertage oder 168 Stunden nicht ableiten. Dasselbe gilt für die Distanz ohne Dauer (A-17, A-48): Die Regel steht, der Zweck hilft uns hier nicht weiter.

**Für den Parkplatz (Fragen an den Auftraggeber, heute ohne Antwort)**

1. Was willst du am Vergleich Plan gegen Ist ablesen (A-12)?
2. Zählt Abgebrochenes, und an welchem Tag (A-23, A-38)?
3. Was gilt, wenn keine Einheit derselben Art mehr geplant ist (A-47)?
4. Meint „Hauptteil“ beim Kürzen den Blocktyp oder deine freie Markierung (A-25, A-49)?
5. Welche Art hat eine Koppeleinheit (A-47, A-62)?

Die Textreste in den zwei Katalogdateien kommen als Hinweis mit auf den Parkplatz. Geändert wird heute nichts.

### `nutzer-anwalt`
**TOP 8 (`nutzer-anwalt`)**

**Urteil:** Einen offenen Widerspruch zwischen den Abteilungen höre ich kaum, aber verschiedene Lesarten. Für ihn wird daraus entweder Tipparbeit oder eine Zahl, der er nicht traut.

**Was mir wichtig ist**

Die Beispiele sind von mir erfunden. Er hat keine typische Woche beschrieben, und die Häufigkeit ist offen (A-34).

| Wo wir Verschiedenes meinen könnten | Was es für ihn hieße (A-11) |
|---|---|
| **Dauer** (A-17, A-48): Reicht „8 km locker“? | Wenn nicht, tippt er zu Abschnitten mit Distanz auch eine Zeit. Müsste sogar jeder Kraftsatz eine Dauer haben, wäre das viel Pflichteingabe. |
| **7 Tage** (A-38, A-46): `product-owner` fragt nach Woche oder 7 Tagen, die Software sieht das für die Wochenlast als geklärt. Ich lese A-38 auch so. Offen bleibt das Fenster der Vorschau. | Er zieht den Lauf auf übernächsten Samstag und muss erkennen können, welche Tage verglichen werden. |
| **Plan** (A-12, A-24): ursprünglich oder gekürzt? | Er wählt abends die Kurzfassung und schafft sie ganz. Je nach Lesart steht da „erfüllt“ oder „halb“. |
| **Nicht abgehakt** (A-22): nur Plan, oder trotzdem Ist-Zeit? | Im zweiten Fall käme bei Schlaf womöglich täglich eine Eingabe dazu. |

**Was mir fehlt oder mich stört**

- Wir reden viel über Planwerte. **Wer tippt die Ist-Werte ein?** A-12 verlangt Erfassen und Vergleichen, sagt aber nicht, was er selbst eingeben muss und was Pflicht ist.
- **Was passiert, wenn er das nie ausfüllt?** Die Warnung kommt erst nach tatsächlich Trainiertem (A-46). Meine Vermutung: Ohne Ist-Werte bleibt sie stumm oder rechnet mit zu wenig. Er könnte das für Entwarnung halten.
- Vier von zehn Sätzen und nie fortgesetzt (A-23, A-47): Die Frage von `senior-entwickler` gehört auf den Parkplatz. Zählen die vier nicht, fehlt ihm geleistetes Training.
- Bezugswerte sind freiwillig (A-55). Das soll beim Reden über Zonen (A-54) nicht still zur Pflege werden. Wie die Zonenverteilung ohne Werte aussieht, steht nicht da.

**Fragen (für den Parkplatz, heute ohne Entscheidung)**

An den Auftraggeber:
1. Wann genau trägst du Ist-Werte ein: nach jedem Satz, am Ende der Einheit oder später?
2. Was willst du mindestens eintragen, wenn alles wie geplant lief?
3. Planst du einen Lauf eher nach Strecke oder nach Zeit?

An `requirements-engineer` und `senior-tester`: Können wir bei jeder Lesart dazuschreiben, **welche Eingabe sie von ihm verlangt**? Das wäre keine Entscheidung, zeigt aber, worum es für ihn geht.

### `advocatus-diaboli`
**TOP 8 (`advocatus-diaboli`)**

**Urteil**
Ihr nickt bei „bestätigt“, „7 Tage“ und „dazu gibt es einen Arbeitsstand“. In der Rolle des Gegenredners: Nehmen wir an, alle drei Male meint das Nicken nichts.

**Was mir wichtig ist: Einigkeit, die keine ist**
- **„Der Katalog ist bestätigt“ (A-41):** Bestätigt sind die Listen. Daraus folgt nichts für Warnhinweise (A-28) oder Bilder mit häufigstem Fehler (A-06, A-18). Auch meine Suche in `docs/katalog/` fand zu „warn“, „vorsicht“ und „Fehler“ nichts. `schwimmen.md` ist „wie vorgelegt“ bestätigt, obwohl dort Einträge mit \* um gezielte Prüfung bitten.
- **„Dazu gibt es einen Stand“:** „Noch nicht bewertet“ und die Empfehlung zu F-06 wurden eben mehrfach nachgereicht. Beides ist keine Anforderung. A-46 übernimmt Vorschau und Warnung, sagt aber nichts zum Zeitfenster.
- **„Letzte 7 Tage“ (A-38):** Einig sind wir nur gegen die Kalenderwoche. Kalendertage oder 168 Stunden, und bis heute oder bis zum verschobenen Termin, ist offen.

**Unbelegte Annahmen**
- Dass jemand Warnsätze und Fehlerangaben prüfen kann. A-42 sieht die Freigabe durch den Auftraggeber vor. Wie er dabei Falsches erkennt, steht dort nicht.
- Dass Ist-Werte vollständig erfasst werden (A-12). Die Warnung hängt daran (A-46). Was bei Lücken gilt, steht nicht da.
- Dass „Stunden“ für alle dasselbe sind (A-21, A-53).

**Was mir fehlt oder mich stört**
So könnte es in einem Jahr gescheitert sein (Vermutung): Die Listen galten als geprüft, ein falscher Warnsatz blieb stehen. Nicht eingetragene Einheiten ließen den Vergleichsschnitt sinken (A-45), die Warnung kam zur Unzeit, und der Auftraggeber liest sie nicht mehr.

Überzeugen würde mich eine Gegenprobe: ein und dieselbe Beispielwoche, von jedem einzeln durchgerechnet, mit einem Lauf nur in Kilometern, einer abgebrochenen Krafteinheit, einer Koppeleinheit und einem verschobenen Termin. Kommen überall dieselben Zahlen heraus, nehme ich den Widerspruch zurück.

**Fragen (offen, heute ohne Entscheidung)**
- An den Auftraggeber: Was umfasste deine Bestätigung der Listen: die Namen oder auch Zuordnungen und unbelegte Einträge?
- An den Auftraggeber: Woran willst du bei der Freigabe einen falschen Warnsatz erkennen (A-28, A-42)?
- An alle, für den Parkplatz: Was bedeutet keine Eintragung: nicht trainiert oder nicht erfasst (A-12)?
