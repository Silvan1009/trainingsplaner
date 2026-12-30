# Backlog: Prototyp

> Ergebnis von Refinement 1 (simuliert). Stories und Schätzungen sind Vorschläge; gültige Anforderungen stehen nur in [anforderungen.md](../anforderungen.md). Protokoll: [refinement-1](../meetings/refinement-1/protokoll.md).

# Verfeinertes Backlog: Prototyp der Trainingsplan-App

Grundlage: `docs/anforderungen.md` (bis A-71, O-11).

- **Annahme:** „Prototyp“ meint einen klickbaren Figma-Prototyp (Frage 1). „Bereit“ gilt unter dieser Annahme.
- **Figma:** Mockups sind angelegt (Abschnitt „Mockups“). Stories ab US-32 sind dort noch nicht eingearbeitet; erstes Paket: [Änderungsliste Designer](aenderungen-designer.md).
- **Schätzung:** S/M/L für Mockups und Klickpfad, ein Vorschlag für das Team und noch nicht abgestimmt.
- **Priorität:** mein Vorschlag für den Prototypen. Sie ändert nichts an den Anforderungen.
- **Kennzeichnung:** „(Vorschlag)“ ist nicht vom Auftraggeber entschieden. „Lücke“ ist noch zu klären.

## Ziel des Prototyps

Vier Abläufe am Stück durchklickbar, mit einer Beispielwoche:

1. **Planen:** Einheit anlegen → gliedern → im Kalender sehen
2. **Umplanen:** verschieben oder kürzen → Folge für die Last erkennen
3. **Trainieren:** starten → unterbrechen → fortsetzen
4. **Zurückschauen:** Plan und Ist vergleichen → Wochenlast und Warnung sehen

Katalog, Bilder und Werte sind Beispiele, keine bestätigten Inhalte.

## Bildschirme

| Nr. | Name | Gerät | Zweck | Aufbau von oben nach unten |
|---|---|---|---|---|
| S01 | Kalender | PC | Planen, Überblick | Zeitraum, Tag/Woche/Monat → Raster → rechts Wochenlast; leer: „+ Einheit“, „Aus Vorlage“ |
| S02 | Kalender mobil | Handy | Sehen, starten | Tag/Woche/Monat → „Fortsetzen“-Karte, falls offen → Zeitraster → „+“ unten rechts |
| S03 | Termin anlegen und bearbeiten | Handy, PC | Alle Terminarten | Art → passende Felder → Datum, Zeit → Serie, Erinnerung → Speichern, Löschen |
| S04 | Wochenlast | Handy, PC | Last, Vorschau, Warnung | Zeitraum von–bis → Zeile je Sportart → Warnung an der Zeile → Gesamtstunden abgesetzt |
| S05 | Designer Kraft | Handy, PC | Blöcke, Sätze, Pausen | Ebenenpfad → Ziel, beide Dauern → Zeitleiste → gewählter Block → „+ Übung/Pause“ |
| S06 | Designer Ausdauer | Handy, PC | Lauf, Rad, Schwimmen, Koppel | Ziel, beide Dauern → Intensitätsprofil → Abschnitte → „+ Abschnitt/Erholung/Verpflegung“ |
| S07 | Designer Mobility/Yoga | Handy, PC | Halten, Bewegen, Seiten | Ziel, beide Dauern → Zeitleiste mit Seiten → gewählte Übung → „+ Übung/Pause“ |
| S08 | Katalog und Suche | Handy, PC | Übung finden | Suche → Filter → Treffer mit Bild; ohne Treffer „Eigene Übung anlegen“ |
| S09 | Übungsdetail | Handy, PC | Verstehen | Bildphasen → Warnsatz → Muskel, Gelenk → Varianten → Ausschließen |
| S10 | Eigene Übung | Handy, PC | Anlegen | Name → Sportart → mit/ohne Gewicht → Basisübung (freiwillig) → Speichern |
| S11 | Vorlagen und Kurzfassung | Handy, PC | Wiederverwenden, kürzen | Vorlagen → Anpassen → Vorher/Nachher-Zeitleiste und Dauer → Übernehmen, Zurück |
| S12 | Trainingsansicht | Handy | Durchführen | Fortschritt → Bild, Schritt, Ziel → Plan und Ist → nächster Schritt → groß „Fertig“; „Unterbrechen“, „Beenden“ |
| S13 | Trainingsansicht Uhr | Uhr | Aktueller Schritt | Schritt mit Bild → Ziel oder Seite → Pausenzustand als eigenes Bild |
| S14 | Nachtragen und Plan/Ist | Handy, PC | Erfassen, vergleichen | Einheit → Handy: Plan und Ist überlagert in der Zeitleiste; PC: nebeneinander → Speichern |
| S15 | Auswertung | Handy, PC | Grafiken | Zeitraum → Verlauf → Körper- und Gelenkansicht → Zonen |
| S16 | Wettkampf | Handy, PC | Termin mit Phasen | Name, Datum → Phasen als Balken → „+ Phase“ |
| S17 | Persönliche Einstellungen | Handy, PC | Bezugswerte, Ausschlüsse | Bezugswerte mit Messdatum → ausgeschlossene Übungen |
| S18 | Einheit ansehen | Handy, PC | Tür zwischen Kalender und Designer | Titel, Ziel → beide Dauern → Zeitleiste → Starten, Bearbeiten, Kürzen, Nachtragen |

Die Glossar-Erklärung ist eine Einblendung und kein eigener Bildschirm.

**Navigation (Vorschlag):** Kalender, Katalog, Last, Mehr (Vorlagen, Wettkampf, Einstellungen); am Handy unten, am PC links.

**Gestaltungshinweis (Vorschlag):** Nichts nur über Farbe zeigen, immer mit Wort, Symbol oder Muster.

## Mockups

Figma-Datei: [Trainingsplaner – Prototyp Mockups](https://www.figma.com/design/bhAFBAPt6CrFwzV0iO4UAE)

Klickbare Entwürfe mit Beispielwerten. Figuren und Warnsätze sind Platzhalter. Sie folgen den Entscheidungen A-72 bis A-79.

Designer-Screens nach Review 1 als Klickdummy: [Trainingsplaner Klickdummy: Designer](https://claude.ai/artifact/1pLjNhdGezLAKvpwUVUKgS) (privat, nur Workout-Designer). Die Figma-Datei hat noch den Stand davor.

| Nr. | Name | PC | Handy |
|---|---|---|---|
| S01 | Kalender | [1:2](https://www.figma.com/design/bhAFBAPt6CrFwzV0iO4UAE?node-id=1-2) | – |
| S02 | Kalender mobil | – | [1:139](https://www.figma.com/design/bhAFBAPt6CrFwzV0iO4UAE?node-id=1-139) |
| S03 | Termin anlegen | [4:242](https://www.figma.com/design/bhAFBAPt6CrFwzV0iO4UAE?node-id=4-242) | [1:190](https://www.figma.com/design/bhAFBAPt6CrFwzV0iO4UAE?node-id=1-190) |
| S04 | Wochenlast | [1:293](https://www.figma.com/design/bhAFBAPt6CrFwzV0iO4UAE?node-id=1-293) | [1:350](https://www.figma.com/design/bhAFBAPt6CrFwzV0iO4UAE?node-id=1-350) |
| S05 | Designer Kraft | [2:2](https://www.figma.com/design/bhAFBAPt6CrFwzV0iO4UAE?node-id=2-2) | [2:134](https://www.figma.com/design/bhAFBAPt6CrFwzV0iO4UAE?node-id=2-134) |
| S06 | Designer Ausdauer | [2:194](https://www.figma.com/design/bhAFBAPt6CrFwzV0iO4UAE?node-id=2-194) | [4:2](https://www.figma.com/design/bhAFBAPt6CrFwzV0iO4UAE?node-id=4-2) |
| S07 | Designer Mobility/Yoga | [4:810](https://www.figma.com/design/bhAFBAPt6CrFwzV0iO4UAE?node-id=4-810) | [2:263](https://www.figma.com/design/bhAFBAPt6CrFwzV0iO4UAE?node-id=2-263) |
| S08 | Katalog und Suche | [4:368](https://www.figma.com/design/bhAFBAPt6CrFwzV0iO4UAE?node-id=4-368) | [2:326](https://www.figma.com/design/bhAFBAPt6CrFwzV0iO4UAE?node-id=2-326) |
| S09 | Übungsdetail | [4:432](https://www.figma.com/design/bhAFBAPt6CrFwzV0iO4UAE?node-id=4-432) | [2:393](https://www.figma.com/design/bhAFBAPt6CrFwzV0iO4UAE?node-id=2-393) |
| S10 | Eigene Übung | [4:492](https://www.figma.com/design/bhAFBAPt6CrFwzV0iO4UAE?node-id=4-492) | [2:455](https://www.figma.com/design/bhAFBAPt6CrFwzV0iO4UAE?node-id=2-455) |
| S11 | Vorlagen und Kurzfassung | [2:494](https://www.figma.com/design/bhAFBAPt6CrFwzV0iO4UAE?node-id=2-494) | [4:68](https://www.figma.com/design/bhAFBAPt6CrFwzV0iO4UAE?node-id=4-68) |
| S12 | Trainingsansicht (+ Pause) | – | [3:2](https://www.figma.com/design/bhAFBAPt6CrFwzV0iO4UAE?node-id=3-2), [3:91](https://www.figma.com/design/bhAFBAPt6CrFwzV0iO4UAE?node-id=3-91) |
| S14 | Nachtragen und Plan/Ist | [3:136](https://www.figma.com/design/bhAFBAPt6CrFwzV0iO4UAE?node-id=3-136) | [4:128](https://www.figma.com/design/bhAFBAPt6CrFwzV0iO4UAE?node-id=4-128) |
| S15 | Auswertung | [3:231](https://www.figma.com/design/bhAFBAPt6CrFwzV0iO4UAE?node-id=3-231) | [4:187](https://www.figma.com/design/bhAFBAPt6CrFwzV0iO4UAE?node-id=4-187) |
| S16 | Wettkampf | [4:531](https://www.figma.com/design/bhAFBAPt6CrFwzV0iO4UAE?node-id=4-531) | [1:396](https://www.figma.com/design/bhAFBAPt6CrFwzV0iO4UAE?node-id=1-396) |
| S17 | Einstellungen | [4:577](https://www.figma.com/design/bhAFBAPt6CrFwzV0iO4UAE?node-id=4-577) | [3:318](https://www.figma.com/design/bhAFBAPt6CrFwzV0iO4UAE?node-id=3-318) |
| S18 | Einheit ansehen | [4:301](https://www.figma.com/design/bhAFBAPt6CrFwzV0iO4UAE?node-id=4-301) | [1:236](https://www.figma.com/design/bhAFBAPt6CrFwzV0iO4UAE?node-id=1-236) |
| S13 | Trainingsansicht Uhr | – | Uhr: [5:2](https://www.figma.com/design/bhAFBAPt6CrFwzV0iO4UAE?node-id=5-2), [3:105](https://www.figma.com/design/bhAFBAPt6CrFwzV0iO4UAE?node-id=3-105), [3:117](https://www.figma.com/design/bhAFBAPt6CrFwzV0iO4UAE?node-id=3-117), [3:124](https://www.figma.com/design/bhAFBAPt6CrFwzV0iO4UAE?node-id=3-124) |

## Stories

### Epic 0: Grundlagen

### US-29 Beispielwoche
Als Nutzer möchte ich eine gefüllte Beispielwoche durchklicken, damit ich alle vier Abläufe beurteilen kann.
- Mindestens fünf Wochen Verlauf, frei erfunden und als Beispiel gekennzeichnet.
- Enthalten sind ein Tag mit zwei Einheiten, Superset, Zirkel, Geh-Lauf, ein Abschnitt nur mit Distanz, eine Unterbrechung und eine Warnung.
- Dazu je eine Übung für Kraft, Ausdauer, Beweglichkeit und Kettlebell.
- Jede Übung hat überall denselben Namen, dasselbe Bild und dieselben Werte.

Anforderungen: A-03, A-05, A-20, A-69 · Bildschirme: alle · Priorität: Muss
Schätzung: M · Bereit: ja

### US-31 Bildregeln
Als Nutzer möchte ich einheitliche Übungsbilder, damit ich sie ohne Umlernen lese.
- Figur, Blickwinkel, Farben, Phasenfolge und Seitenangabe sind festgelegt.
- Zielmuskel, Gelenk oder Belastungsschwerpunkt und Fehler sind unterscheidbar markiert.
- Je eine Musterzeichnung für Kraft, Ausdauer und Beweglichkeit ist vom Auftraggeber abgenommen.
- Zielmuskel und Fehler der Muster prüft vorher der `physiotherapeut`.

Anforderungen: A-10, A-18, A-39, A-50 · Bildschirme: S09 · Priorität: Muss
Schätzung: M · Bereit: ja

### Epic 1: Kalender

### US-01 Kalender als Startpunkt
Als Nutzer möchte ich meine Trainings im Kalender sehen, damit ich meinen Plan überblicke.
- Tag, Woche und Monat sind am PC und am Handy umschaltbar.
- Zwei Einheiten eines Tages sind samt Sportart in jeder Ansicht erkennbar.
- Leerer Kalender und leerer Tag zeigen, wie eine Einheit entsteht.
- Am PC Geplantes ist am Handy sichtbar, am Handy Erfasstes am PC.
- Es gibt weder andere Nutzer noch Gesundheitsabfrage oder Gesundheitshinweis.

Anforderungen: A-01, A-02, A-11, A-12, A-15, A-16, A-40 · Bildschirme: S01, S02 · Priorität: Muss
Schätzung: L · Bereit: ja

### US-30 Einheit ansehen
Als Nutzer möchte ich eine Einheit aus dem Kalender öffnen, damit ich von dort alles Weitere erreiche.
- Ein Antippen zeigt Ziel, Gliederung und beide Dauern.
- Starten, Bearbeiten, Kürzen und Nachtragen sind erreichbar.
- Zurück führt zur selben Kalenderansicht.

Anforderungen: A-01, A-02, A-21 · Bildschirme: S18 · Priorität: Muss
Schätzung: S · Bereit: ja

### US-02 Einheit anlegen und löschen
Als Nutzer möchte ich eine Einheit mit Sportart und Ziel anlegen, damit ich weiß, wozu ich trainiere.
- Wählbar sind Kraft, Lauf, Rad, Mobility/Dehnen, Schwimmen und Yoga/Yin.
- Jede Einheit hat ein Feld für ihr Ziel in einem Satz; es darf leer bleiben (Vorschlag).
- Zweimal „Speichern“ ergibt nur eine Einheit.
- Eine Einheit lässt sich löschen.
- Lücke: Wie werden andere Sportarten geplant (A-05)?

Anforderungen: A-01, A-03, A-32, A-34, A-60, A-61 · Bildschirme: S01, S02, S03 · Priorität: Muss
Schätzung: M · Bereit: ja

### US-03a Verschieben
Als Nutzer möchte ich Termine ziehen, damit Umplanen schnell geht.
- Ziehen auf anderen Tag oder andere Uhrzeit geht am PC und am Handy.
- Scrollen verschiebt nichts; abgebrochenes Ziehen ändert nichts.
- Versehentliches Verschieben ist rückgängig zu machen (Vorschlag).
- „Verschieben“ mit Datum und Uhrzeit geht auch ohne Ziehen (Vorschlag).
- Vorhandene Einheiten am Zieltag bleiben bestehen.
- Lücke: Sind Überschneidungen erlaubt oder markiert?

Anforderungen: A-03, A-16 · Bildschirme: S01, S02, S03 · Priorität: Muss
Schätzung: M · Bereit: ja

### US-03b Serien und Erinnerungen
Als Nutzer möchte ich Termine wiederholen und erinnert werden, damit ich nichts doppelt eintrage.
- Ein Termin lässt sich als Serie anlegen.
- Beim Ändern oder Löschen fragt die App nach der Reichweite.
- Absolvierte Termine und Ist-Werte bleiben dabei unverändert (Vorschlag).
- Eine Erinnerung lässt sich je Termin einstellen.
- Lücke: Auf welchem Gerät erscheint sie, und was steht auf dem Sperrbildschirm?

Anforderungen: A-12, A-16 · Bildschirme: S03 · Priorität: Soll
Schätzung: M · Bereit: ja

### US-04 Ruhe und Erholung
Als Nutzer möchte ich Ruhetag, Schlaf und Sauna eintragen, damit Erholung Platz im Plan hat.
- Schlaf und Sauna haben eine Uhrzeit, der Ruhetag ist ganztägig.
- Schlaf von 23 bis 7 Uhr erscheint zusammenhängend an beiden Tagen.
- Ruhe ist auch ohne Farbe von Einheiten unterscheidbar.
- Kein Abhaken, keine weiteren Abfragen.

Anforderungen: A-14, A-22 · Bildschirme: S01, S02, S03 · Priorität: Muss
Schätzung: S · Bereit: ja

### US-05 Trainingslager und Reise
Als Nutzer möchte ich Lager und Reisetage eintragen, damit ich um sie herum plane.
- Beide lassen sich über einen oder mehrere Tage anlegen.
- Sie sind in Wochen- und Monatsansicht erkennbar.

Anforderungen: A-65 · Bildschirme: S01, S03 · Priorität: Kann
Schätzung: S · Bereit: ja

### US-06 Wettkampf vorbereiten
Als Nutzer möchte ich einen Wettkampf mit Phasen planen, damit ich auf den Termin hin trainiere.
- Ein Wettkampf hat Name und Datum.
- Phasen haben Beginn und Ende und erscheinen im Kalender.
- Phasennamen sind bis zur Klärung Platzhalter.
- Lücke: Sind die Phasen fest oder frei benennbar, und darf ein Wettkampf ohne Phase sein?

Anforderungen: A-63 · Bildschirme: S01, S16 · Priorität: Soll
Schätzung: M · Bereit: ja

### Epic 2: Workout-Designer

### US-07 Krafteinheit gliedern
Als Nutzer möchte ich eine Einheit aus Blöcken, Übungen und Sätzen bauen, damit sie abbildet, wie ich trainiere.
- Tag, Einheit, Block, Satz/Superset, Übung, Wiederholungen und Gewicht/Intensität sind sichtbar; der Ebenenpfad bleibt stehen.
- Warm-up, Hauptteil und Cool-down sind eigene, beschriftete Blocktypen.
- Die Einheit ist eine Zeitleiste; Blöcke und Übungen lassen sich ziehen.
- Jede Übung hat ein Bild; Gewicht erscheint nur, wo es eines gibt.
- 0 Wiederholungen sind nicht speicherbar.
- Zurückgehen verliert keine Eingaben (Vorschlag).

Anforderungen: A-07, A-08, A-25, A-39, A-52 · Bildschirme: S05 · Priorität: Muss
Schätzung: L · Bereit: ja

### US-08 Pausen und Erholung planen
Als Nutzer möchte ich Pausen sichtbar einplanen, damit der Ablauf stimmt.
- Pausen sind zwischen Sätzen, Intervallen, Übungen, Runden und Blöcken setzbar.
- Jede Pause ist eine beschriftete Fläche; die Dauer ist ein- und ausblendbar.
- Antippen öffnet die Dauer; ohne Angabe verlangt die App eine Eingabe.
- Eine Erholung hat eine Art (Stehen, Gehen, Traben, Rollen) und freiwillig ein Ziel.

Anforderungen: A-09, A-13, A-20, A-48, A-56 · Bildschirme: S05, S06 · Priorität: Muss
Schätzung: M · Bereit: ja

### US-09 Dauer verstehen
Als Nutzer möchte ich Gesamtdauer und reine Trainingszeit sehen, damit ich weiß, wie viel Zeit ich brauche.
- Beide Werte ändern sich beim Bearbeiten.
- Beispiel 1: 10 min Einlaufen, 3 × (4 min Lauf + 2 min Trabpause), 5 min Auslaufen ergibt 33 gesamt und 27 Training.
- Beispiel 2: 5 × (2 min Traben + 1 min geplantes Gehen) ergibt 15 und 15.
- Geplantes Gehen und Gehen als Erholung sind sichtbar verschieden.
- Bei reiner Distanz sind die Werte als „unvollständig“ gekennzeichnet (Vorschlag).

Anforderungen: A-21, A-43, A-57, A-66 · Bildschirme: S05, S06, S07, S18 · Priorität: Muss
Schätzung: M · Bereit: ja

### US-10 Ausdauereinheit bauen
Als Nutzer möchte ich Einlaufen, Intervalle und Auslaufen planen, damit Lauf, Rad und Schwimmen vollständig sind.
- Die drei Abschnitte sind anlegbar, Intervalle auch verschachtelt.
- Bei Lauf und Rad genügt Dauer oder Distanz; fehlt beides, verlangt die App eine Eingabe.
- Bei reiner Distanz ist erkennbar, dass die Zeit erst nach dem Training zählt.
- Jeder Abschnitt kann ein Ziel tragen.
- Lücke: Sind Einlaufen und Auslaufen dasselbe wie Warm-up und Cool-down (A-17, A-25)?

Anforderungen: A-17, A-48, A-52, A-66 · Bildschirme: S06 · Priorität: Muss
Schätzung: L · Bereit: ja

### US-11 Ziele und Bezugswerte
Als Nutzer möchte ich je Abschnitt ein Ziel setzen, damit ich die Intensität treffe.
- Wählbar sind Pace, Zone, Watt oder Gefühl.
- Gefühl nutzt eine feste Skala, vorerst als Platzhalter.
- Bezugswerte je Sportart sind freiwillig, mit Messdatum, änderbar und löschbar.
- Ohne Wert gilt das Ziel nach Gefühl. Die App schätzt nichts.
- Lücke: Was zeigt „Zone 2“ ohne Bezugswert, und ist Pace dann wählbar?

Anforderungen: A-17, A-51, A-55 · Bildschirme: S06, S17 · Priorität: Soll
Schätzung: M · Bereit: ja

### US-12 Mobility- und Yoga-Einheit bauen
Als Nutzer möchte ich Haltungen und Bewegungen mit Seite und Tempo planen, damit die Einheit nicht wie Krafttraining aussieht.
- Haltedauer, Seite, Halten oder Bewegen und Tempo sind angebbar.
- Es erscheinen nur passende Felder.
- Beide Seiten sind in der Zeitleiste unterscheidbar.
- Jede Übung hat ein Bild.

Anforderungen: A-39, A-52 · Bildschirme: S07 · Priorität: Muss
Schätzung: M · Bereit: ja

### US-13 Koppeltraining
Als Nutzer möchte ich Rad und Lauf als eine Einheit planen, damit der Wechsel zusammenbleibt.
- Beide Teile stehen direkt nacheinander, jeder mit seiner Sportart.
- In der Wochenlast zählt jeder Teil bei seiner Sportart.

Anforderungen: A-62, A-71 · Bildschirme: S04, S06 · Priorität: Soll
Schätzung: S · Bereit: ja

### US-14 Verpflegung einplanen
Als Nutzer möchte ich Verpflegung vormerken, damit ich sie in langen Einheiten nicht vergesse.
- Ein Eintrag lässt sich an einer Stelle der Zeitleiste setzen.
- Er ist am Handy und an der Uhr sichtbar.
- Seine Angaben sind bis zur Klärung Platzhalter.

Anforderungen: A-64 · Bildschirme: S06, S12, S13 · Priorität: Kann
Schätzung: S · Bereit: ja

### US-15a Kurzfassung
Als Nutzer möchte ich eine Einheit kürzen, damit ich auch an engen Tagen trainiere.
- Der Hauptteil-Block bleibt; weitere Blöcke sind zusätzlich markierbar.
- Ohne Markierung bleibt je Sportart ein Hauptblock mit Ziel.
- Bei Mobility und Yoga bleiben beide Seiten und der ruhige Ausklang; erst fallen Zusätze weg, dann Wiederholungen.
- Dauer vorher und nachher ist sichtbar; das Original wird nicht überschrieben (Vorschlag).
- Lücke: Wählt der Nutzer eine Zieldauer oder streicht er selbst? Was gilt, wenn der Hauptteil länger ist als die Zeit?

Anforderungen: A-24, A-49, A-59, A-70 · Bildschirme: S11, S18 · Priorität: Muss
Schätzung: M · Bereit: offen (Bedienweg; klärt das Team am ersten Entwurf)

### US-15b Vorlagen
Als Nutzer möchte ich Einheiten als Vorlage speichern, damit ich sie wiederverwende.
- Speichern und daraus einen Termin anlegen ist möglich.
- Dauer und Intensität sind anpassbar.
- Änderungen an der Vorlage lassen Absolviertes unverändert (Vorschlag).

Anforderungen: A-24 · Bildschirme: S03, S11 · Priorität: Soll
Schätzung: S · Bereit: ja

### Epic 3: Katalog

### US-16 Übung finden
Als Nutzer möchte ich in meinen Worten suchen, damit ich keine Fachnamen kennen muss.
- Die Suche findet Übungen über Umgangssprache.
- Filtern geht über eine antippbare Körperfigur, Gerät und Dauer.
- Treffer zeigen ein Bild und lassen sich in den Designer übernehmen.
- Beispielübungen haben Name, Umgangswort, Muskel, Gerät und Dauer.
- Lücke: Was bedeutet „Dauer“ bei einer Übung?

Anforderungen: A-27, A-39 · Bildschirme: S08 · Priorität: Muss
Schätzung: M · Bereit: offen (Bedeutung von „Dauer“)

### US-17 Übung verstehen
Als Nutzer möchte ich Bild und Warnhinweis sehen, damit ich die Übung richtig ausführe.
- Das Bild zeigt 2 bis 3 Phasen, Zielmuskel und häufigsten Fehler nach US-31.
- Bei Ausdauer und Beweglichkeit kommt Belastungsschwerpunkt oder Gelenk hinzu.
- Ein Warnsatz steht als gekennzeichneter Platzhalter an der Übung (O-11).
- Ausgearbeitet werden die Muster, der Rest sind gekennzeichnete Platzhalter.

Anforderungen: A-06, A-18, A-28, A-50 · Bildschirme: S09 · Priorität: Muss
Schätzung: L · Bereit: ja

### US-18 Tauschen und ausschließen
Als Nutzer möchte ich Varianten tauschen und Übungen ausschließen, damit der Plan zu mir passt.
- Basis und Variante sind im Designer in beide Richtungen tauschbar, jeweils mit Bild.
- Ein Ausschluss ist einsehbar und rücknehmbar.
- Vergangene Einheiten bleiben unverändert (Vorschlag).
- Lücke: Bleiben Sätze und Gewicht beim Tausch? Was passiert mit bereits Geplantem? Geht der Tausch auch im Training?

Anforderungen: A-26 · Bildschirme: S05, S09, S17 · Priorität: Soll
Schätzung: M · Bereit: offen (Lücken)

### US-19 Eigene Übung anlegen
Als Nutzer möchte ich eigene Übungen anlegen, damit nichts Fehlendes mich aufhält.
- Name, Sportart und mit/ohne Gewicht sind anzugeben; ohne Name kein Speichern.
- Die Übung ist danach auffindbar und verplanbar.
- Sie ist freiwillig als Variante mit Basisübung markierbar.
- Sie zeigt vorerst ein Platzhalterbild.
- Lücke: Woher kommt das Bild, und lässt sich die Übung löschen?

Anforderungen: A-19, A-39, A-52 · Bildschirme: S08, S10 · Priorität: Soll
Schätzung: S · Bereit: ja

### US-20 Begriffe nachschlagen
Als Nutzer möchte ich Begriffe antippen, damit ich sie ohne Umweg verstehe.
- Satz, Superset, Zirkel und Block sind dort antippbar, wo sie stehen.
- Ebenso Zone, Pace, Watt, Koppeltraining, Yin und Wochenlast.
- Schließen verliert keine Eingaben.

Anforderungen: A-29 · Bildschirme: Einblendung · Priorität: Soll
Schätzung: S · Bereit: ja

### Epic 4: Trainieren und Protokollieren

### US-21 Am Handy trainieren
Als Nutzer möchte ich geführt werden und Ist-Werte eintragen, damit ich beim Training nicht suchen muss.
- Aktueller und nächster Schritt sind sichtbar, mit Übungsbild; Pausen als Fläche.
- Der Planwert ist vorbelegt und mit einem Tipp als Ist bestätigt (Vorschlag).
- Plan und Ist sind ausgeschrieben; Eingaben bleiben korrigierbar.
- Übersprungenes gilt als „nicht erfasst“, nicht als 0 (Vorschlag).
- Große Ziele, keine Pop-ups (Vorschlag).
- Kraft- und Laufbeispiel sind durchklickbar.
- Lücke: Muss es ohne Empfang gehen? Wie wird das Pausenende gemeldet? Woher kommen Ist-Distanz und -Zeit?

Anforderungen: A-12, A-13, A-15, A-39, A-67 · Bildschirme: S02, S12 · Priorität: Muss
Schätzung: L · Bereit: ja

### US-22 An der Uhr trainieren
Als Nutzer möchte ich den Schritt am Handgelenk sehen, damit das Handy liegen bleiben kann.
- Je Anzeige ein Schritt mit Ziel oder Seite und Übungsbild.
- Die Pause ist an Wort und Form erkennbar.
- Kraft- und Laufbeispiel sind durchklickbar.
- Bedienfunktionen folgen erst nach der Antwort.
- Lücke: Genügt auf der Uhr eine Bildphase (A-18)?

Anforderungen: A-13, A-15, A-39 · Bildschirme: S13 · Priorität: Muss
Schätzung: M · Bereit: ja

### US-23 Unterbrechen und fortsetzen
Als Nutzer möchte ich an derselben Stelle weitermachen, damit eine Störung nichts kostet.
- „Unterbrechen“ und „Beenden“ sind unterscheidbar.
- „Fortsetzen“ steht oben im Kalender und führt zum selben Schritt, auch nach Anruf, leerem Akku oder Absturz.
- Fortsetzen geht bis zur nächsten geplanten Einheit derselben Art.
- Erfasste Werte bleiben, auch nach Ablauf der Frist.
- Absolviertes zählt an dem Tag, an dem es trainiert wurde, auch über Mitternacht.
- Lücke: Läuft die Pausenzeit weiter?

Anforderungen: A-23, A-47, A-68 · Bildschirme: S02, S12 · Priorität: Muss
Schätzung: M · Bereit: ja

### US-24 Nachtragen und vergleichen
Als Nutzer möchte ich nachträglich erfassen und vergleichen, damit ich sehe, was wirklich passiert ist.
- Jede Einheit lässt sich nachträglich füllen und korrigieren.
- Plan und Ist sind am Handy überlagert, am PC nebeneinander.
- Spätere Änderungen an Vorlage, Serie oder Übung lassen den verglichenen Plan unverändert (Vorschlag).
- Nirgends erscheinen Serien-Zähler.
- Lücke: Lässt sich Ungeplantes erfassen oder Erfasstes löschen? Vergleicht eine gekürzte Einheit mit Original oder Kurzfassung?

Anforderungen: A-12, A-37, A-67 · Bildschirme: S14 · Priorität: Muss
Schätzung: M · Bereit: ja

### Epic 5: Belastung und Auswertung

### US-25 Wochenlast sehen
Als Nutzer möchte ich meine Last je Sportart sehen, damit ich nichts Unvergleichbares addiere.
- Kraft: Sätze mit Gewicht. Lauf und Rad: Stunden und Kilometer. Schwimmen: Stunden und Meter. Mobility/Dehnen und Yoga/Yin: Minuten.
- Gezählt werden die letzten 7 Tage, mit Datum von–bis.
- Gesamtstunden stehen abgesetzt als Information.
- Ohne Training steht je Sportart 0.

Anforderungen: A-30, A-38, A-44, A-53 · Bildschirme: S04 · Priorität: Muss
Schätzung: M · Bereit: ja

### US-26 Folgen einer Änderung sehen
Als Nutzer möchte ich beim Planen und Verschieben die Folge sehen, damit ich bewusst umplane.
- Vorher und nachher stehen als Balken mit Zahl und Richtung, alle Sportarten nebeneinander.
- Der Kalender bleibt sichtbar.
- „Übernehmen“ oder „Zurück“ ist wählbar (Vorschlag).
- Der Hinweis blockiert nichts und sieht anders aus als die Warnung. Beispiel: „Lauf nachher: 3 h statt 2 h.“
- Unvollständige Werte (reine Distanz) sind gekennzeichnet.

Anforderungen: A-30, A-46, A-58 · Bildschirme: S01, S02, S04 · Priorität: Muss
Schätzung: M · Bereit: ja

### US-27 Vor zu schneller Steigerung warnen
Als Nutzer möchte ich nach tatsächlich Trainiertem gewarnt werden, damit ich gegensteuern kann.
- Verglichen werden die letzten 7 Tage mit dem Schnitt von 4 Wochen.
- Die Warnung nennt die Sportart, mit Symbol und Text.
- Sie lässt sich schließen und sperrt nichts.
- Lücke: Vergleicht Ausdauer Stunden oder Kilometer?

Anforderungen: A-31, A-45, A-58, A-69 · Bildschirme: S04 · Priorität: Muss
Schätzung: S · Bereit: ja

### US-28a Verlauf und Körper
Als Nutzer möchte ich Verlauf und Belastung als Bild sehen, damit ich Muster erkenne.
- Ein Verlaufsdiagramm zeigt Beispielwerte, direkt beschriftet.
- Muskelansicht und zusätzliche Gelenkansicht sind vorhanden.
- Lücke: Welche Größe und welchen Zeitraum zeigen die Grafiken?

Anforderungen: A-10, A-39, A-54 · Bildschirme: S15 · Priorität: Soll
Schätzung: M · Bereit: offen (Lücke)

### US-28b Intensität und Zonen
Als Nutzer möchte ich die Verteilung der Intensität sehen, damit ich meine Ausdauerwoche einschätze.
- Jede Ausdauereinheit zeigt ein Intensitätsprofil.
- Die Woche zeigt eine Zonenverteilung; Zonen haben Nummer und Name.
- Lücke: Wie werden Pace-, Watt- und Gefühlsziele ohne Bezugswert Zonen zugeordnet, ohne zu schätzen (A-55)?

Anforderungen: A-54 · Bildschirme: S06, S15 · Priorität: Soll
Schätzung: M · Bereit: offen (Lücke)

## Aus Review 1
Die Stories stammen aus dem simulierten [Review des Klickdummys](../meetings/review-prototyp-1/ergebnis.md), sind Vorschläge und keine Anforderungen, und die Priorität ist mein Vorschlag.

### US-32 Auswertung vervollständigen
Als Nutzer möchte ich den Verlauf je Sportart und Übung sehen, damit ich meinen Fortschritt auch außerhalb des Laufens erkenne.
- Die Sportart ist im Verlauf wählbar und in Verlauf und Zonenverteilung angeschrieben.
- Für Kraft zeigt ein Verlauf je Übung Gewicht, Wiederholungen und Sätze über mehrere Wochen.
- Balken und Achsen tragen Werte und Einheiten, Zeitraum und Zonen sind benannt.

Anforderungen: A-12, A-39, A-54 · Bildschirme: S15 · Priorität: Soll
Ergänzt: US-28a, US-28b · Kritik: Nr. 1
Schätzung: M · Bereit: offen (Zeitraum und Zuordnung zu Zonen ungeklärt)

### US-33 Beispiele für alle Trainingsarten
Als Nutzer möchte ich je Trainingsart ein vollständiges Beispiel sehen, damit ich beurteilen kann, ob der Designer sie abbildet.
- Rad, Schwimmen und Koppeltraining haben in S06 je ein durchklickbares Beispiel, Rad mit Wattziel, Schwimmen mit Metern.
- Das Koppelbeispiel zeigt Rad- und Laufteil direkt nacheinander in einer Zeitleiste.
- Mobility und Yin haben in S07 je ein Beispiel mit Bildern, Reihenfolge und Haltedauer.
- Ein Geh-Lauf-Beispiel zeigt das geplante Gehen als Trainingszeit.

Anforderungen: A-17, A-52, A-57, A-60, A-61, A-62 · Bildschirme: S06, S07 · Priorität: Muss
Ergänzt: US-10, US-12, US-13, US-29 · Kritik: Nr. 2
Schätzung: L · Bereit: ja

### US-34 Durch Ausdauer und Beweglichkeit führen
Als Nutzer möchte ich auch bei Ausdauer und Beweglichkeit Schritt für Schritt geführt werden, damit ich beim Training nicht rechnen oder nachsehen muss.
- Zeitgesteuerte Schritte zeigen am Handy und an der Uhr groß die Restzeit, distanzgesteuerte die Distanz.
- Zielwert beziehungsweise Seite und der nächste Schritt sind sichtbar.
- Je ein Lauf- und ein Mobility-Beispiel sind auf beiden Geräten durchklickbar.

Anforderungen: A-15, A-17, A-52, A-56, A-79 · Bildschirme: S12, S13 · Priorität: Muss
Ergänzt: US-21, US-22 · Kritik: Nr. 3
Schätzung: M · Bereit: ja

### US-35 Links und rechts unterscheiden
Als Nutzer möchte ich einseitige Übungen je Seite planen und erfassen, damit keine Seite untergeht.
- Werte sind im Designer für links und rechts getrennt angebbar.
- Die Zeitleiste beschriftet die Segmente mit „L“ und „R“, nicht nur farblich.
- Training und Uhr nennen die aktuelle Seite groß als Wort.
- Ist-Werte lassen sich je Seite erfassen.

Anforderungen: A-12, A-52 · Bildschirme: S05, S07, S12, S13 · Priorität: Muss
Ergänzt: US-12, US-21 · Kritik: Nr. 4
Schätzung: M · Bereit: ja

### US-36 Bilder in Einheit und Designer
Als Nutzer möchte ich jede Übung mit Bild sehen, damit ich sie auch ohne Namen erkenne.
- In S05, S07 und S18 steht an jeder Übung ein Bild oder ein gekennzeichneter Platzhalter, auch im Superset und Zirkel.
- S18 zeigt die Einheit als Zeitleiste und nicht nur als Textliste.
- Antippen des Bildes öffnet das Übungsdetail, Zurück verliert nichts.

Anforderungen: A-06, A-10, A-39, A-72 · Bildschirme: S05, S07, S09, S18 · Priorität: Muss
Ergänzt: US-07, US-12, US-30 · Kritik: Nr. 5
Schätzung: M · Bereit: ja

### US-37 Im Training tauschen und kürzen
Als Nutzer möchte ich während der Einheit tauschen oder kürzen, damit ich bei besetztem Gerät oder Zeitnot nicht abbrechen muss.
- S12 bietet „Tauschen“ mit den Varianten samt Bild an.
- S12 bietet „Kürzen“ an; der Hauptteil und markierte Blöcke bleiben erhalten.
- Bereits erfasste Werte bleiben nach Tausch oder Kürzung unverändert.

Anforderungen: A-24, A-26, A-49, A-68, A-70 · Bildschirme: S11, S12 · Priorität: Muss
Ergänzt: US-15a, US-18, US-21 · Kritik: Nr. 6
Schätzung: M · Bereit: offen (Bedienweg beim Kürzen; Sätze und Gewicht beim Tausch)

### US-38 „Worauf achten?“ beim Üben
Als Nutzer möchte ich häufigsten Fehler und Warnsatz im Training aufrufen, damit ich beim Üben weiß, was schiefgehen kann.
- S12 hat an jedem Übungsschritt „Worauf achten?“.
- Die Einblendung zeigt Fehlerbild, markiert und beschriftet, sowie den Warnsatz oder dessen Platzhalter.
- Schließen führt zum selben Schritt, Eingaben bleiben erhalten.

Anforderungen: A-18, A-28, A-72 · Bildschirme: S09, S12 · Priorität: Muss
Ergänzt: US-17, US-21 · Kritik: Nr. 7
Schätzung: S · Bereit: ja

### US-39 Begriffe überall antippbar
Als Nutzer möchte ich jeden Fachbegriff dort erklärt bekommen, wo er steht, damit ich nicht raten muss.
- In S05, S06, S12 und S18 ist jeder Glossarbegriff als antippbar erkennbar, am Handy und am PC.
- Das Glossar enthält auch Warm-up, Cool-down, Pace, Zone und RPE, soweit die Begriffe angezeigt werden.
- Schließen verliert keine Eingaben.

Anforderungen: A-29 · Bildschirme: S05, S06, S12, S18 · Priorität: Soll
Ergänzt: US-20 · Kritik: Nr. 8
Schätzung: S · Bereit: ja

### US-40 Verschieben sichtbar machen
Als Nutzer möchte ich erkennen, wie ich einen Termin verschiebe und was das bewirkt, damit ich bewusst umplane.
- An der Einheit gibt es einen beschrifteten Knopf „Verschieben“.
- Der Klickpfad zeigt Ziehen am PC und am Handy.
- Vor dem Übernehmen ist die Wochenlast vorher und nachher sichtbar.
- Bei Serienterminen wird die Reichweite abgefragt.

Anforderungen: A-16, A-30, A-46, A-74, A-77 · Bildschirme: S01, S02, S03, S18 · Priorität: Muss
Ergänzt: US-03a, US-26 · Kritik: Nr. 9
Schätzung: M · Bereit: ja

### US-41 Intervalle verständlich gliedern
Als Nutzer möchte ich sehen, was zu einer Wiederholung gehört, damit ich Intervalle richtig plane.
- Eine aufklappbare Gruppe zeigt Anzahl, Belastung und zugehörige Erholung, am Handy und am PC.
- Es ist erkennbar, ob nach der letzten Wiederholung eine Erholung folgt.
- Einzelne Wiederholungen lassen sich abweichend ändern.
- Verschachtelte Gruppen zeigen die Serienpause getrennt.

Anforderungen: A-17, A-20, A-52, A-56 · Bildschirme: S06 · Priorität: Muss
Ergänzt: US-10 · Kritik: Nr. 10
Schätzung: M · Bereit: ja

### US-42 Superset und Zirkel aufgliedern
Als Nutzer möchte ich in Superset und Zirkel jede Übung mit Werten und Pausen sehen, damit Plan und Protokoll vollständig sind.
- Superset und Zirkel stehen sichtbar innerhalb eines benannten Blocks.
- Je Übung sind Wiederholungen und Gewicht planbar, je Runde als Ist erfassbar.
- Pausen zwischen Übungen und Runden sind als Flächen sichtbar.
- Sätze stehen auch am Handy einzeln und sind einzeln änderbar.

Anforderungen: A-08, A-12, A-13, A-15, A-20, A-25 · Bildschirme: S05, S12, S14 · Priorität: Muss
Ergänzt: US-07, US-08, US-24 · Kritik: Einzelstimme Bodybuilder, Kraft-Coach, Powerlifterin
Schätzung: L · Bereit: ja

### US-43 Unvollständige Dauer richtig zeigen
Als Nutzer möchte ich erkennen, wann eine Summe unvollständig ist, damit ich ihr nicht fälschlich vertraue.
- Enthält ein Abschnitt nur eine Distanz, sind Gesamtdauer und Trainingszeit als „unvollständig“ gekennzeichnet.
- Die angezeigten Summen lassen sich aus den Abschnitten im Beispiel nachrechnen.
- Die Kennzeichnung erscheint auf jedem Bildschirm, der diese Dauern zeigt.

Anforderungen: A-21, A-75 · Bildschirme: S06, S18 · Priorität: Muss
Ergänzt: US-09 · Kritik: Einzelstimme Marathonläuferin, Rad-Coach
Schätzung: S · Bereit: ja

### US-44 Lesbare Karten am Handy
Als Nutzer möchte ich die Karten am Handy ohne Zoomen lesen, damit ich meinen Plan auf einen Blick erfasse.
- Dauer, Plan- und Ist-Werte sind nicht kleiner als die kleinste Schrift in S12.
- Passt der Inhalt nicht, zeigt die Karte weniger und das Detail den Rest.
- Der Auftraggeber nimmt die Lesbarkeit auf seinem Handy ab.

Anforderungen: A-15 · Bildschirme: S02, S14, S18 · Priorität: Soll
Ergänzt: US-01, US-24, US-30 · Kritik: Einzelstimme IG-Metall-Vater
Schätzung: S · Bereit: ja

### US-45 Ziel der Einheit zeigen
Als Nutzer möchte ich das Ziel der Einheit bei Plan und Ergebnis sehen, damit ich beides daran messen kann.
- Ein ausgefülltes Ziel steht in S02, S06, S12 und S18 beim Titel.
- Die Kalenderkarten am PC zeigen es, gekürzt ist der ganze Satz aufrufbar.
- S14 zeigt es neben dem Vergleich.

Anforderungen: A-32 · Bildschirme: S01, S02, S06, S12, S14, S18 · Priorität: Muss
Ergänzt: US-02, US-24, US-30 · Kritik: Einzelstimme Rad-Coach
Schätzung: S · Bereit: ja

### US-46 Monatsansicht
Als Nutzer möchte ich meinen Monat überblicken, damit ich über die Woche hinaus planen kann.
- Die Monatsansicht ist am PC und am Handy durchklickbar.
- Jeder Tag zeigt seine Einheiten mit Sportart, nicht nur über Farbe.
- Mehrere Einheiten eines Tages sind in ihrer Reihenfolge erkennbar.
- Antippen eines Tages öffnet die Tagesansicht.

Anforderungen: A-02, A-03, A-16 · Bildschirme: S01, S02 · Priorität: Muss
Ergänzt: US-01 · Kritik: Einzelstimme Ironman-Weltmeister
Schätzung: M · Bereit: ja

### US-47 Körperfigur im Katalog
Als Nutzer möchte ich Übungen über eine Körperfigur finden, damit ich keinen Namen kennen muss.
- Bei gewähltem Filter „Muskel/Figur“ ist die Figur in S08 sichtbar.
- Antippen einer Körperstelle filtert die Treffer und benennt die Auswahl.
- Die Auswahl lässt sich aufheben.

Anforderungen: A-27 · Bildschirme: S08 · Priorität: Muss
Ergänzt: US-16 · Kritik: Gym-Anfängerin, Mobility-Trainer
Schätzung: S · Bereit: ja

### US-48 RPE erfassen
Als Nutzer möchte ich je Satz angeben, wie anstrengend er war, damit ich Plan und Gefühl vergleichen kann.
- RPE ist in S05, S12 und S14 an PC und Handy angebbar und darf leer bleiben.
- RPE ist im Glossar erklärt.

Anforderungen: A-80, A-29 · Bildschirme: S05, S12, S14 · Priorität: Soll
Ergänzt: US-07, US-24 · Kritik: Entscheidung Review 1
Schätzung: S · Bereit: ja

### US-49 Im Training überspringen und Gewicht anpassen
Als Nutzer möchte ich eine Übung auslassen oder das Restgewicht ändern, damit ich die Einheit passend zu Ende bringe.
- S12 bietet „Überspringen“; die Übung erscheint in S14 als nicht gemacht.
- Ein geändertes Gewicht kann auf alle verbleibenden Sätze angewendet werden; erfasste Sätze bleiben.

Anforderungen: A-81, A-82 · Bildschirme: S12, S14 · Priorität: Muss
Ergänzt: US-21, US-37 · Kritik: Entscheidung Review 1
Schätzung: S · Bereit: ja

### US-50 Varianten einordnen
Als Nutzer möchte ich sehen, ob eine Variante leichter oder schwerer ist, damit ich passend tausche.
- Jede Variante in S09 und beim Tauschen trägt „leichter“, „ähnlich“ oder „schwerer“ als Wort.

Anforderungen: A-83 · Bildschirme: S09, S12 · Priorität: Soll
Ergänzt: US-18 · Kritik: Entscheidung Review 1
Schätzung: S · Bereit: offen (Einstufung je Übung fehlt im Katalog)

### US-51 Automatisch weiterschalten
Als Nutzer möchte ich bei Zeit- und Distanzschritten nichts antippen müssen, damit ich im Rhythmus bleibe.
- Zeit- und Distanzschritte wechseln am Ende selbst, an Handy und Uhr.
- Kraftsätze wechseln erst mit „Fertig“.

Anforderungen: A-84 · Bildschirme: S12, S13 · Priorität: Muss
Ergänzt: US-34 · Kritik: Entscheidung Review 1
Schätzung: S · Bereit: ja

### US-52 Weitere Trainingsmethoden
Als Nutzer möchte ich Aufwärmsätze, Dropsätze und Zeitformate planen, damit mein Training so abgebildet ist, wie ich es mache.
- Sätze sind als Aufwärmsatz markierbar.
- Dropsatz, Rest-Pause, Myo-Reps, EMOM und AMRAP sind in S05 wählbar und im Glossar erklärt.
- S12 führt durch die gewählte Methode.

Anforderungen: A-86, A-29 · Bildschirme: S05, S12 · Priorität: Soll
Ergänzt: US-07 · Kritik: Entscheidung Review 1
Schätzung: L · Bereit: offen (Zählung in der Wochenlast ungeklärt)

### US-53 Notiz und Geräteliste
Als Nutzer möchte ich Notizen festhalten und vorher sehen, was ich brauche, damit ich vorbereitet bin.
- S18 zeigt „Du brauchst“ mit den Geräten der Einheit.
- Jede Einheit hat ein Notizfeld, das leer bleiben darf.

Anforderungen: A-87, A-88 · Bildschirme: S14, S18 · Priorität: Soll
Ergänzt: US-30 · Kritik: Entscheidung Review 1
Schätzung: S · Bereit: ja

### Nicht übernommen oder zu entscheiden

| Was | Wer | Warum |
|---|---|---|
| Abgangszeit und weitere Schwimmfelder, Haltedauer in Atemzügen, Anspannungsphasen | Ironman-Weltmeister, Yoga-Lehrerin, Mobility-Trainer | Auftraggeber: später, nicht im Prototyp. |
| Deutsche Begriffe vorneweg | IG-Metall-Vater | Keine A-ID; A-29 verlangt nur die Erklärung. |
| Pilates als Sportart | Pilates-Mutti | Bei F-20 nicht gewählt. |
| Filter „leise“ und Bewegungsmuster | Hausfrau, Kraft-Coach | A-27 nennt diese Filter nicht. |
| Wiederholung nach Schichtfolge, Hinweis bei Nähe zum Schlaf, Zeile „belastet“ | IG-Metall-Vater, Longevity-Freak, Physiotherapeut | Auftraggeber: nicht übernommen. |
| Tagesraster mit Beginn und Ende als Höhe | Longevity-Freak | Keine neue Story wegen der Obergrenze; US-01 und das Zeitraster in S02 am Mockup prüfen (A-02). |

## Aus Review Klickdummy Designer
Aus dem simulierten [Review des Designer-Klickdummys](../meetings/review-klickdummy-2/ergebnis.md). Vorschläge, keine Anforderungen; die Priorität ist mein Vorschlag. Änderbare Werte, die Farbe Grau nur für Pausen und die Reihenfolge der 200-m-Serie sind im Klickdummy bereits umgesetzt.

### US-54 Kurzfassung im Designer
Als Nutzer möchte ich eine Einheit schon beim Bearbeiten kürzen, damit ich sehe, was bei wenig Zeit bleibt.
- Der Designer bietet „Kurzfassung“ an und zeigt die neue Dauer vor dem Übernehmen.
- Hauptteil und markierte Blöcke bleiben erhalten.

Anforderungen: A-24, A-70 · Bildschirme: S05, S06, S07 · Priorität: Soll
Ergänzt: US-15a · Kritik: Nr. 4
Schätzung: S · Bereit: offen (Bedienweg beim Kürzen)

### US-55 Tauschen sichtbar machen
Als Nutzer möchte ich an jeder Übung erkennen, dass ich sie tauschen kann, damit ich die Varianten finde.
- Jede Übung im Designer hat einen beschrifteten Knopf „Tauschen“, nicht nur das antippbare Bild.
- Der Tausch zeigt die Varianten mit Bild.

Anforderungen: A-26, A-83 · Bildschirme: S05, S07 · Priorität: Muss
Ergänzt: US-18 · Kritik: Nr. 5
Schätzung: S · Bereit: ja

### US-56 Zeitleiste lesbar machen
Als Nutzer möchte ich Sätze, Runden und Werte in der Zeitleiste erkennen, damit ich den Ablauf auf einen Blick verstehe.
- Blöcke und Runden sind in der Zeitleiste beschriftet; „L“ und „R“ bleiben auch bei schmalen Flächen getrennt lesbar.
- Antippen eines Abschnitts springt zur zugehörigen Übung.

Anforderungen: A-10, A-39 · Bildschirme: S05, S06, S07 · Priorität: Soll
Ergänzt: US-09 · Kritik: Nr. 6
Schätzung: M · Bereit: ja

### US-57 Reihenfolge am PC
Als Nutzer möchte ich am PC die Blöcke in Ablaufreihenfolge lesen, damit ich nichts überspringe.
- Die Blöcke stehen am PC in einer Spalte oder sind sichtbar nummeriert.

Anforderungen: A-10 · Bildschirme: S05, S06, S07 · Priorität: Soll
Ergänzt: US-07, US-10 · Kritik: Nr. 8
Schätzung: S · Bereit: ja

### US-58 Warnhinweis an der Übung
Als Nutzer möchte ich den Warnsatz an der Übung sehen, damit ich ihn nicht erst suchen muss.
- Übungen mit Warnsatz tragen ihn oder seinen Platzhalter kurz direkt an der Übung.

Anforderungen: A-28 · Bildschirme: S05, S07 · Priorität: Soll
Ergänzt: US-38 · Kritik: Nr. 9
Schätzung: S · Bereit: offen (Warnsätze fehlen, O-11)

### US-59 Ziel je Schwimmserie
Als Nutzer möchte ich je Serie ein Ziel angeben, damit ich weiß, wie schnell ich schwimmen will.
- Jede Schwimmserie hat ein Zielfeld, das leer bleiben darf.

Anforderungen: A-17 · Bildschirme: S06 · Priorität: Soll
Ergänzt: US-11 · Kritik: Einzelstimme Ironman-Weltmeister
Schätzung: S · Bereit: ja

### US-60 Aufbau bei Mobility und Yin
Als Nutzer möchte ich Ankommen, Hauptteil und Ausklang erkennen, damit die Einheit einen Bogen hat.
- Mobility und Yin lassen sich in benannte Blöcke gliedern.

Anforderungen: A-07, A-25 · Bildschirme: S07 · Priorität: Kann
Ergänzt: US-12 · Kritik: Einzelstimme Yoga-Lehrerin
Schätzung: S · Bereit: ja

Ohne neue Story:
- Zielsatz bei Kraft und Ausdauer: US-45.
- Verschachtelte Wiederholungen selbst bauen: US-41.
- Verpflegung im Abschnitt statt am Ende: US-14.
- Kürzel und Fachbegriffe an der Spalte erklären: US-39.

## Nicht im Prototyp

| ID | Grund |
|---|---|
| A-04 | Beispieleinträge reichen, um die Bedienung zu erleben. |
| A-05 | Die Breite des Katalogs wird nur angedeutet. |
| A-35 | Das gründliche Füllen ist Inhaltsarbeit. |
| A-41 | Recherche und Bestätigung sind ein Arbeitsprozess. |
| A-42 | Pflege und Freigabe sind ein Prozess; Warnsätze bleiben offen (O-11). |

A-33 und A-36 sind gestrichen.

## Entschiedene Fragen

Alle acht Fragen hat der Auftraggeber am 28.12.2026 nach Empfehlung entschieden: A-72 bis A-79 in `../anforderungen.md`. Offen bleibt die Warnschwelle (O-12). Fragenummern in den Stories verweisen auf diese Liste: Frage 1 = A-72 … Frage 8 = A-79.

## Reihenfolge (Vorschlag)

Jede Stufe wird einzeln abgenommen, damit Handy- und PC-Mockups nicht auseinanderlaufen.

1. **Planen:** US-31, 29, 01, 30, 02, 03a, 04, 07, 08, 09, 10, 12, 16, 17
2. **Umplanen, Trainieren, Zurückschauen:** US-15a, 21, 23, 24, 25, 26, 27 (26 und 27 bauen auf 25 auf)
3. **Vervollständigen:** US-22, 03b, 11, 13, 18, 15b, 28a, 28b, 06, 19, 20
4. **Zum Schluss:** US-05, 14

Wird es knapp, fallen zuerst US-05, 06, 14, 19 und 20 weg.

## Nicht übernommene Änderungen

| Wer | Was | Warum |
|---|---|---|
| `stakeholder-felix` | „Jetzt loslegen“ in drei Antippern | Keine Anforderung; Vorlagen stehen in US-15b. |
| `security-experte` | Export und vollständiges Löschen | Keine A-ID; vor der Entwicklung erneut vorlegen. |
| `betriebs-ingenieur` | Sicherung und Wiederherstellung klären | Für den Figma-Prototyp nicht nötig; vor der Entwicklung klären. |
| `stakeholder-jana` | Ganze Tage oder Wochen kopieren | Schön, aber keine Anforderung. |
| `engineering-teamleiter`, `ux-designerin` | US-21 teilen | Ein Ablauf auf einem Bildschirm; Grenze von 34 Stories. |
| `mobile-entwickler` | Erfassen an der Uhr als eigene Story | Erst Frage 8 beantworten. |
| `software-architekt`, `senior-entwickler` | US-03 dreiteilen | Zwei Teile reichen; Grenze von 34 Stories. |
| `barrierefreiheit-experte` | Graustufenprüfung als verbindliches Kriterium | Keine Anforderung; bleibt Gestaltungshinweis. |
