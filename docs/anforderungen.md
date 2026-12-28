# Anforderungen: Trainingsplan-App

Stand: 28.12.2026. Phase: Planung. Es wird noch nichts implementiert und noch nicht über die Entwicklung nachgedacht.

Diese Datei ist die einzige gültige Quelle für die Anforderungen. Abschnitt 1 ist der Originalwortlaut des Auftraggebers und wird nicht verändert. Abschnitt 2 ordnet ihn und vergibt IDs, ohne etwas hinzuzufügen. Abschnitt 3 sammelt offene Punkte, über die noch niemand entschieden hat.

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

### Rahmenbedingungen

| ID | Rahmenbedingung |
|---|---|
| R-01 | In der aktuellen Phase wird nichts implementiert. |
| R-02 | Mehrere KI-Tools arbeiten am Projekt und müssen auf denselben Stand zugreifen. |
| R-03 | Sämtliche Planungsarbeit wird so detailliert wie möglich festgehalten. |
| R-04 | Technologien darf die KI selbst wählen. Das geschieht erst, wenn der Auftraggeber die Entwicklungsphase startet. |

## 3. Offene Punkte

Nicht entschieden. Antworten kommen vom Auftraggeber, nicht aus Annahmen der Agents.

| ID | Frage | Betrifft |
|---|---|---|
| O-01 | Nutzt nur der Auftraggeber die App oder auch andere Personen? | A-01 |
| O-02 | Auf welchen Geräten wird geplant, auf welchen trainiert? | A-01, A-10 |
| O-03 | Geht es nur um Planung, oder werden absolvierte Trainings auch protokolliert und ausgewertet? | A-01 |
| O-04 | Welche Outlook-Funktionen sind gemeint: Tages-, Wochen- und Monatsansicht, Drag-and-drop, Serientermine, Erinnerungen? | A-02 |
| O-05 | Wie wird Ausdauertraining gegliedert (Distanz, Dauer, Zonen, Intervalle), das nicht aus Sätzen und Wiederholungen besteht? | A-05, A-08 |
| O-06 | An welchen Stellen gibt es Pausen: zwischen Sätzen, Übungen, Blöcken, Einheiten? | A-09 |
| O-07 | Welchen Stil haben die Übungsbilder, und wie viele Phasen einer Bewegung zeigen sie? | A-06 |
| O-08 | Kann der Nutzer eigene Übungen ergänzen? | A-04 |
