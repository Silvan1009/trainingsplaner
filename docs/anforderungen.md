# Anforderungen: Trainingsplan-App

Stand: 28.12.2026, nach Termin 4 (Anforderungen und Software). Phase seit 30.12.2026: Entwicklung der ersten Betaversion (A-89).

Diese Datei ist die einzige gültige Quelle für die Anforderungen. Abschnitt 1 ist der Originalwortlaut des Auftraggebers und wird nicht verändert. Abschnitt 2 ordnet ihn und vergibt IDs (A-01 bis A-10) und ergänzt spätere Entscheidungen des Auftraggebers (ab A-11). Abschnitt 3 sammelt offene Punkte, Abschnitt 4 die entschiedenen.

## 1. Originalwortlaut

> Ich will eine App, mit der ich mir meinen Trainingsplan zusammenstellen kann. Ich will aber nicht nur eine Liste an Übungen, sondern mehr:
>
> Folgendes Definiert erstmal die Planung der App. Implementiert werden soll noch nichts. Es sollen mehrere KI-Tools dran arbeiten. Deswegen soll sämtliche Planungsarbeit mit so vielen Details wie möglich festgehalten werden
>
> * Kalender wie Outlook, nur dass Termine wie Trainings sind
> * Alle bekannten Übungen vorhinterlegt
>    * Verschiedenste Laufeinheiten, Rennradeinheiten, Body Building Übungen, Mobility, Stretching, Kettle Bells, etc.... Alles denkbare
> * Ich will einen Workout-Designer, mit dem ich mir eine Trainingseinheit unterteilen kann
>    * Gliederungen: Tag, Einheit, Block, Set/Superset, Übung, Wiederholungen, Gewicht/Intensität, ...
> * Alles soll sehr Graphisch dargestellt und umgesetzt sein,
> * Erstelle Bilder zu den einzelnen Übungen
> * Vergiss Pausenzeiten nicht
> * Mehrere Einheiten pro Tag möglich

Technische Vorgabe im Originalwortlaut:

> * Entscheide selbst über Technologien

Der Auftrag, die Sub-Agents anzulegen, ist in `agents/` umgesetzt; Übersicht in `AGENTS.md`.

## 2. Anforderungen mit IDs

| ID | Anforderung |
|---|---|
| A-01 | Der Nutzer stellt sich mit der App seinen eigenen Trainingsplan zusammen. Sie ist mehr als eine Liste von Übungen. |
| A-02 | Es gibt einen Kalender wie in Outlook. Die Termine darin sind Trainings. |
| A-03 | Mehrere Einheiten pro Tag sind möglich. |
| A-04 | Alle bekannten Übungen sind vorhinterlegt. |
| A-05 | Der Übungskatalog deckt mindestens ab: Laufeinheiten, Rennradeinheiten, Bodybuilding-Übungen, Mobility, Stretching, Kettlebells. Die Aufzählung ist ausdrücklich nicht abschließend („alles Denkbare“). |
| A-06 | Zu den einzelnen Übungen werden Bilder erstellt. |
| A-07 | Ein Workout-Designer unterteilt eine Trainingseinheit. |
| A-08 | Gliederungsebenen des Designers: Tag, Einheit, Block, Set/Superset, Übung, Wiederholungen, Gewicht/Intensität. Die Aufzählung ist offen („...“). |
| A-09 | Pausenzeiten sind planbar. |
| A-10 | Alles ist sehr grafisch dargestellt und umgesetzt. |
| A-11 | Nur der Auftraggeber nutzt die App. |
| A-12 | Die App plant und protokolliert: Ist-Werte absolvierter Trainings werden erfasst und mit dem Plan verglichen. |
| A-13 | Pausen erscheinen in der Zeitleiste einer Einheit immer als Fläche. Die Zahl (Dauer) ist optional einblendbar. |
| A-14 | Ruhe und Erholung sind eigene Kalendereinträge. Auch Schlaf und Sauna sind mit Uhrzeit planbar. Erweitert A-02. |
| A-15 | Geplant wird am Handy und am PC, trainiert mit Handy und Uhr. |
| A-16 | Der Kalender bietet Tages-, Wochen- und Monatsansicht, Ziehen und Ablegen, Serientermine und Erinnerungen. |
| A-17 | Ausdauereinheiten bestehen aus Einlaufen, Intervallen und Auslaufen. Jeder Abschnitt hat Dauer oder Distanz und ein Ziel: Pace, Zone, Watt oder Gefühl. |
| A-18 | Übungsbilder sind einheitliche Illustrationen mit 2 bis 3 Bewegungsphasen, markiertem Zielmuskel und dem häufigsten Fehler. |
| A-19 | Der Nutzer kann eigene Übungen anlegen. Sie sind optional als Variante markierbar, mit Verweis auf die Basisübung. |
| A-20 | Pausen sind planbar zwischen Sätzen und Intervallen, zwischen Übungen und Runden (Superset, Zirkel) und zwischen Blöcken. Pausen zwischen Einheiten eines Tages wurden nicht gewählt. |
| A-21 | Eine Einheit zeigt zwei Werte: die Gesamtdauer und die reine Trainingszeit. |
| A-22 | Ruheeinträge (Ruhetag, Schlaf, Sauna) werden nicht abgehakt und nicht in Serien-Zählern (Streaks) gewertet. |
| A-23 | Eine unterbrochene Einheit wird an derselben Stelle fortgesetzt. |
| A-24 | Einheiten lassen sich als Vorlage speichern und in Dauer und Intensität anpassen, auch als Kurzfassung. |
| A-25 | Warm-up, Hauptteil und Cool-down sind eigene Blocktypen. |
| A-26 | Varianten einer Übung sind direkt tauschbar. Übungen lassen sich persönlich ausschließen. |
| A-27 | Der Katalog ist nach Umgangssprache, Körperfigur, Gerät und Dauer durchsuchbar. |
| A-28 | An der jeweiligen Übung steht ein kurzer Warnhinweis als Satz. |
| A-29 | Ein Glossar definiert Begriffe wie Satz, Superset, Zirkel und Block. Die Erklärung ist in der App antippbar. |
| A-30 | Wochenstunden und Wochenbelastung sind sichtbar. Beim Verschieben ist die Folge für die Woche erkennbar. |
| A-31 | Bei zu schneller Steigerung warnt die App. Es bleibt bei der Warnung, sie blockiert nichts. |
| A-32 | Jede Einheit hat ein Feld für ihr Ziel in einem Satz. |
| A-33 | *Gestrichen am 28.12.2026:* Der Auftraggeber hat 1RM wieder aus dem Konzept entfernt. ID wird nicht neu vergeben. |
| A-34 | Trainiert werden Krafttraining, Laufen, Rennrad sowie Mobility und Dehnen. Die Häufigkeit ist nicht angegeben. |
| A-35 | Der Katalog deckt zuerst die Sportarten aus A-34 gründlich ab. Die übrigen Bereiche aus A-04 und A-05 folgen später. |
| A-36 | *Gestrichen am 28.12.2026* zusammen mit A-33 (1RM). Die App schätzt kein 1RM. |
| A-37 | Die App hat keine Serien-Zähler (Streaks), auch nicht für Trainings. |
| A-38 | Wochenlast und Steigerungswarnung zählen die letzten 7 Tage, nicht die Kalenderwoche. |
| A-39 | „Sehr grafisch“ (A-10) heißt: Zeitleiste und Blöcke statt Listen, Körperansicht der belasteten Muskeln, Verlaufsdiagramme und Übungen immer mit Bild. |
| A-40 | Die App hat keinen Gesundheitshinweis und keine Gesundheitsabfrage. Die Warnhinweise an den Übungen (A-28) bleiben. |
| A-41 | Die Katalogliste je Sportart erstellen die Fach-Agents mit großem Rechercheaufwand. Der Auftraggeber bestätigt die Listen. |
| A-42 | Die KI entwirft und pflegt Warnhinweise und Katalog, der Auftraggeber gibt frei. |
| A-43 | Lockeres Gehen, Traben oder Rollen zwischen Belastungen zählt, wenn überhaupt, als Erholung, nicht als Trainingszeit. *Geändert durch A-57: eigens geplantes Gehen zählt.* |
| A-44 | Die Wochenlast wird getrennt gezeigt: Ausdauer in Stunden, Kraft in Sätzen mit Gewicht. Gesamtstunden nur zur Information. |
| A-45 | Die Steigerungswarnung vergleicht die letzten 7 Tage mit dem Schnitt mehrerer Wochen. Die Zahl der Wochen ist nicht festgelegt. *Zahl der Wochen festgelegt durch A-69.* |
| A-46 | Beim Planen oder Verschieben zeigt eine Vorschau die Wochenlast vorher und nachher mit Hinweis. Die Warnung (A-31) kommt erst nach tatsächlich Trainiertem. |
| A-47 | Eine unterbrochene Einheit lässt sich bis zur nächsten geplanten Einheit derselben Art fortsetzen. |
| A-48 | Fehlt eine Dauer, verlangt die App die Eingabe. *Geändert durch A-66: Distanz genügt.* |
| A-49 | Beim Kürzen bleibt der vom Nutzer markierte Hauptteil erhalten. Ohne Markierung bleibt je Sportart ein Hauptblock mit Ziel. |
| A-50 | Bilder für Ausdauer und Beweglichkeit markieren den Zielmuskel, ergänzt um Belastungsschwerpunkt oder Gelenk. |
| A-51 | Ein Ziel „nach Gefühl“ wird über eine feste Skala angegeben. |
| A-52 | Der Designer bildet jede Trainingsart so ab, wie sie trainiert wird: verschachtelte Intervalle, Haltedauer, Seite, Halten oder Bewegen, Tempo. Jede Trainingsart zeigt nur ihre Felder; Gewicht nur, wo es eines gibt. Erweitert A-08 und A-17. |
| A-53 | Die Wochenübersicht zeigt je Sportart eine Zeile: Kraft in Sätzen mit Gewicht, Lauf und Rad in Stunden und Kilometern, Schwimmen in Stunden und Metern, Mobility/Dehnen und Yoga/Yin in Minuten. Erweitert A-44. |
| A-54 | Ausdauer und Beweglichkeit bekommen eigene Grafiken: Intensitätsprofil je Einheit, Zonenverteilung je Woche und eine Gelenkansicht zusätzlich zur Muskelansicht. Erweitert A-39. |
| A-55 | Der Nutzer kann je Sportart freiwillig eigene Bezugswerte (etwa Watt- oder Tempobereiche) mit Messdatum hinterlegen. Ohne Wert gilt das Ziel nach Gefühl. Die App schätzt keine Werte. |
| A-56 | Eine Erholung hat eine Art (Stehen, Gehen, Traben, Rollen) und freiwillig ein Ziel. Erweitert A-09 und A-20. |
| A-57 | Eigens geplante Gehabschnitte (Geh-Lauf-Training) zählen als Trainingszeit, sonstige Erholung nicht. Ändert A-43. |
| A-58 | Die Steigerungswarnung gilt je Sportart. Die Vorschau zeigt alle Sportarten nebeneinander. Präzisiert A-31, A-45 und A-46. |
| A-59 | Beim Kürzen von Mobility- oder Yoga-Einheiten bleiben beide Seiten und der ruhige Ausklang erhalten; zuerst fallen Zusätze weg, dann Wiederholungen. Ergänzt A-49. |
| A-60 | Schwimmen ist eine weitere Sportart. Erweitert A-34. |
| A-61 | Yoga und Yin sind eine eigene Einheitsart. Erweitert A-34. |
| A-62 | Koppeltraining (Rad direkt in den Lauf) lässt sich als zusammengehörige Einheit planen. |
| A-63 | Wettkampftermine mit Vorbereitungsphasen sind planbar. |
| A-64 | Verpflegung lässt sich in langen Einheiten planen. |
| A-65 | Trainingslager und Reisetage stehen im Kalender. |
| A-66 | Bei Lauf und Rad genügt je Abschnitt Dauer oder Distanz. Bei reiner Distanz zählt die Zeit erst nach dem Training. Ändert A-48. |
| A-67 | Ist-Werte lassen sich während der Einheit oder nachträglich eintragen. Präzisiert A-12. |
| A-68 | Bei einer abgebrochenen Einheit zählt jeder absolvierte Teil an dem Tag, an dem er trainiert wurde. Präzisiert A-23 und A-38. |
| A-69 | Die Steigerungswarnung vergleicht die letzten 7 Tage mit dem Schnitt von 4 Wochen. Präzisiert A-45. |
| A-70 | Beim Kürzen bleibt der Block vom Typ Hauptteil erhalten; der Nutzer kann auch andere Blöcke markieren. Präzisiert A-25 und A-49. |
| A-71 | Eine Koppeleinheit zählt anteilig je Sportart: Radteil beim Rad, Laufteil beim Lauf. Präzisiert A-53 und A-62. |
| A-72 | Der Prototyp ist klickbar in Figma, die Planungsphase bleibt. Ungeklärtes (Warnsätze, Gefühlsskala, Verpflegungsangaben, Phasennamen, fehlende Bilder) erscheint darin als Platzhalter. |
| A-73 | Die Warnung zur Wochenlast vergleicht die letzten 7 Tage mit den 4 Wochen davor. Bei zu wenig Daten wird nicht gewarnt, sondern „zu wenig Daten“ angezeigt. Präzisiert A-31 und A-69. |
| A-74 | Die Vorschau der Wochenlast zeigt die 7 Tage bis zum Zieltag (Trainiertes plus Geplantes) und erscheint auch beim Kürzen. Präzisiert A-38 und A-46. |
| A-75 | Bei Kraft gibt der Nutzer einmal eine änderbare Zeit je Satz als Vorgabe für die Dauer an. Ein Abschnitt nur mit Distanz zeigt die Dauer als unvollständig; das gilt für Lauf, Rad und Schwimmen. Präzisiert A-21, A-48 und A-66. |
| A-76 | Sätze ohne Gewicht zählen in der Wochenlast mit und werden als „davon ohne Gewicht“ ausgewiesen. Präzisiert A-53. |
| A-77 | Beim Ändern oder Löschen eines Serientermins wählt der Nutzer „nur dieser“, „dieser und folgende“ oder „alle“. Präzisiert A-16. |
| A-78 | Eine unterbrochene Einheit bleibt fortsetzbar bis zum nächsten Termin derselben Sportart; ohne Folgetermin bleibt sie offen, bis der Nutzer sie beendet. Präzisiert A-47. |
| A-79 | An der Uhr kann der Nutzer anzeigen, abhaken, unterbrechen und fortsetzen; Werte ändert er dort nicht. Präzisiert A-15. |
| A-80 | RPE (gefühlte Anstrengung je Satz) ist ein freiwilliges Feld beim Planen, Trainieren und Vergleichen, an PC und Handy. |
| A-81 | Im Training kann der Nutzer eine Übung überspringen, ohne die Einheit abzubrechen. |
| A-82 | Im Training kann der Nutzer das Gewicht für alle verbleibenden Sätze einer Übung auf einmal ändern. |
| A-83 | Varianten einer Übung sind als leichter, ähnlich oder schwerer gekennzeichnet. Präzisiert A-26. |
| A-84 | Zeit- und Distanzschritte (Ausdauer, Halten) schalten automatisch weiter; Kraftsätze bestätigt der Nutzer mit „Fertig“. |
| A-85 | Die Trainingsansicht am Handy zeigt wenige große Angaben; weitere (Fehlerbild, letzter Wert) sind antippbar. |
| A-86 | Der Designer kennt zusätzlich markierte Aufwärmsätze, Dropsatz, Rest-Pause, Myo-Reps, EMOM und AMRAP. Präzisiert A-08. |
| A-87 | Jede Einheit hat ein freiwilliges Notizfeld. |
| A-88 | Vor dem Start zeigt die Einheit, welche Geräte gebraucht werden („Du brauchst“). |
| A-89 | Nach dem letzten Refinement wird die erste Betaversion implementiert. Ihr Umfang steht in `meetings/refinement-2/ergebnis.md`. Hebt R-01 auf und erfüllt die Bedingung in R-04. |

### Rahmenbedingungen

| ID | Rahmenbedingung |
|---|---|
| R-01 | *Aufgehoben durch A-89.* In der Planungsphase wurde nichts implementiert. |
| R-02 | Mehrere KI-Tools arbeiten am Projekt und müssen auf denselben Stand zugreifen. |
| R-03 | Sämtliche Planungsarbeit wird so detailliert wie möglich festgehalten. |
| R-04 | Technologien darf die KI selbst wählen. Das geschieht erst, wenn der Auftraggeber die Entwicklungsphase startet. |

## 3. Offene Punkte

Neue offene Punkte bekommen die nächste freie O-ID (ab O-12).

| ID | Offener Punkt |
|---|---|
| O-11 | Warnsätze je Übung (A-28) sind noch nicht entworfen. Vor dem Start der Entwicklung entwirft die KI sie, der Auftraggeber gibt sie listenweise frei (A-42). |
| O-12 | Die Schwelle, ab der vor zu schneller Steigerung gewarnt wird (A-31, A-73), ist offen. Bis dahin gilt ein gekennzeichneter Beispielwert. |

## 4. Entschiedene Punkte

Entscheidungen des Auftraggebers vom 28.12.2026.

| ID | Frage war | Entscheidung |
|---|---|---|
| O-01 | Nutzt nur der Auftraggeber die App? | A-11 |
| O-02 | Geräte zum Planen und Trainieren? | A-15 |
| O-03 | Nur planen oder auch protokollieren? | A-12 |
| O-04 | Welche Outlook-Funktionen? | A-16 |
| O-05 | Gliederung von Ausdauertraining? | A-17 |
| O-06 | An welchen Stellen gibt es Pausen? | A-20 |
| O-07 | Stil und Phasen der Übungsbilder? | A-18 |
| O-08 | Eigene Übungen? | A-19 |
| O-09 | Zählen Pausen in die Gesamtdauer? | A-21 |
| O-10 | Ruheeinträge abhaken oder in Streaks werten? | A-22 |

### Termin 3

Entscheidung vom 28.12.2026. Die Fragen stehen in `meetings/termin-3/ergebnis.md`.

| Frage | Inhalt | Entscheidung |
|---|---|---|
| F-13 | Planbarkeit je Trainingsart? | A-52 |
| F-14 | Inhalt der Wochenübersicht? | A-53 |
| F-15 | Eigene Grafiken? | A-54 |
| F-16 | Eigene Bezugswerte? | A-55 |
| F-17 | Inhalt einer Erholung? | A-56 |
| F-18 | Zählt geplantes Gehen? | A-57 |
| F-19 | Wovor warnen? | A-58 |
| F-20 | Weitere Sportarten? | A-60, A-61; Pilates nicht gewählt |
| F-21 | Welche Extras? | A-62 bis A-65 |
| F-22 | Kürzen von Mobility/Yoga? | A-59 |
| – | Kataloge für Schwimmen und Yoga/Yin? | Ja, jetzt, nach dem Verfahren aus A-41 |
| – | Wochenwerte für Schwimmen und Yoga? | in A-53 enthalten |

### Termin 4

Entscheidung vom 28.12.2026. Die Fragen stehen in `meetings/termin-4/ergebnis.md`.

| Frage | Inhalt | Entscheidung |
|---|---|---|
| 1 | Läufe nach Strecke oder Zeit? | A-66 |
| 2 | Wann Ist-Werte eintragen? | A-67 |
| 3 | Zählt Abgebrochenes, an welchem Tag? | A-68 |
| 4 | Über wie viele Wochen vergleichen? | A-69 |
| 5 | Was ist der Hauptteil beim Kürzen? | A-70 |
| 6 | Wie zählt eine Koppeleinheit? | A-71 |
| 7 | Wann Warnsätze entwerfen und freigeben? | Später, vor der Entwicklung (O-11) |

### Refinement 1

Entscheidung vom 28.12.2026. Die Fragen stehen in `meetings/refinement-1/protokoll.md` und `backlog/prototyp.md`.

| Frage | Inhalt | Entscheidung |
|---|---|---|
| 1 | Was ist der Prototyp? | A-72 |
| 2 | Wann wird gewarnt? | A-73 |
| 3 | Welche 7 Tage zeigt die Vorschau? | A-74 |
| 4 | Dauer ohne Zeitangabe? | A-75 |
| 5 | Sätze ohne Gewicht? | A-76 |
| 6 | Serie ändern oder löschen? | A-77 |
| 7 | Wie lange fortsetzbar? | A-78 |
| 8 | Was kann die Uhr? | A-79 |

### Review 1

Entscheidung vom 28.12.2026. Die Punkte stehen in `backlog/prototyp.md`, Abschnitt „Aus Review 1“.

| Inhalt | Entscheidung |
|---|---|
| RPE am Handy? | A-80 |
| Überspringen und Restgewicht im Training? | A-81, A-82 |
| Varianten kennzeichnen? | A-83 |
| Automatisch weiterschalten? | A-84 |
| Mehr Angaben oder größer? | A-85 |
| Weitere Trainingsmethoden? | A-86 |
| Schwimm-Abgangszeit, Atemzüge, Anspannungsphasen? | Später, nicht im Prototyp |
| Notizfeld, „Du brauchst“? | A-87, A-88 |
| Wiederholung nach Schicht, Schlafnähe, „belastet“, Filter „leise“? | Nicht übernommen |

### Kickoff-Vorschläge

Entscheidung vom 28.12.2026. Die V-IDs stehen in `meetings/kickoff/ergebnis.md`.

| Vorschlag | Ergebnis |
|---|---|
| V-03, V-10, V-24, V-09, V-26, V-06, V-08, V-11, V-16, V-28 | Übernommen als A-23 bis A-32 (in dieser Reihenfolge) |
| V-17 | Verworfen, soweit es 1RM betrifft (A-33 gestrichen). RPE bleibt Vorschlag (später mit A-80 übernommen). |
| V-29, V-31, V-35, V-39 | Gefragt, nicht übernommen. Bleiben Vorschläge. |
| alle übrigen | Nicht gesondert gefragt. Teile davon können in A-11 bis A-22 aufgegangen sein. |
