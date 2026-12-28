# Refinement 1: Protokoll

> Simuliertes Meeting.

## Entwurf von `product-owner`

## Ziel des Prototyps

Ich will vier Abläufe am Stück durchklicken können, mit einer Beispielwoche:

1. **Planen:** Einheit anlegen → gliedern → im Kalender sehen
2. **Umplanen:** verschieben oder kürzen → Folge für die Last erkennen
3. **Trainieren:** starten → unterbrechen → fortsetzen
4. **Zurückschauen:** Plan und Ist vergleichen → Wochenlast und Warnung sehen

Katalog, Bilder und Werte sind Beispiele, keine bestätigten Inhalte. Die Prioritäten sind mein Vorschlag für den Prototypen und ändern nichts an den Anforderungen.

## Bildschirme

| Nr. | Name | Gerät | Zweck |
|---|---|---|---|
| S01 | Kalender Tag/Woche/Monat | PC | Planen und Überblick |
| S02 | Kalender mobil | Handy | Tag sehen, Einheit starten |
| S03 | Termin anlegen und bearbeiten | Handy, PC | Einheit, Ruhe, Lager, Reise, Serie, Erinnerung |
| S04 | Wochenlast | Handy, PC | Zeilen je Sportart, Vorschau, Warnung |
| S05 | Designer Kraft | Handy, PC | Blöcke, Sätze, Pausen |
| S06 | Designer Ausdauer | Handy, PC | Lauf, Rad, Schwimmen, Koppel |
| S07 | Designer Mobility/Yoga | Handy, PC | Halten, Bewegen, Seiten |
| S08 | Katalog und Suche | Handy, PC | Übung finden |
| S09 | Übungsdetail | Handy, PC | Bild, Warnsatz, Varianten |
| S10 | Eigene Übung | Handy, PC | Übung anlegen |
| S11 | Vorlagen und Kurzfassung | Handy, PC | Wiederverwenden, anpassen |
| S12 | Trainingsansicht | Handy | Durchführen, Ist-Werte, fortsetzen |
| S13 | Trainingsansicht Uhr | Uhr | Aktueller Schritt und Pause |
| S14 | Nachtragen und Plan/Ist | Handy, PC | Erfassen und vergleichen |
| S15 | Auswertung | Handy, PC | Verlauf, Zonen, Muskeln, Gelenke |
| S16 | Wettkampf und Vorbereitung | Handy, PC | Termin mit Phasen |
| S17 | Persönliche Einstellungen | Handy, PC | Bezugswerte, ausgeschlossene Übungen |
| S18 | Glossar-Einblendung | Handy, PC | Begriff antippen, Erklärung lesen |

## Stories

### Epic 1: Kalender

### US-01 Kalender als Startpunkt
Als Nutzer möchte ich meine Trainings in einem Kalender sehen, damit ich meinen Plan überblicke.
- Tages-, Wochen- und Monatsansicht sind umschaltbar.
- Am PC und am Handy lässt sich von hier aus planen.
- Ein Antippen öffnet die Einheit mit ihrer Gliederung.
- Es gibt weder Teilen noch andere Nutzer noch Gesundheitsabfrage oder Gesundheitshinweis.

Anforderungen: A-01, A-02, A-11, A-15, A-16, A-40 · Bildschirme: S01, S02 · Priorität: Muss

### US-02 Einheit anlegen
Als Nutzer möchte ich eine Einheit mit Sportart und Ziel anlegen, damit ich weiß, wozu ich trainiere.
- Wählbar sind Kraft, Lauf, Rad, Mobility/Dehnen, Schwimmen und Yoga/Yin.
- Ein Tag kann mindestens zwei Einheiten zeigen, beide einzeln zu öffnen.
- Jede Einheit hat ein Feld für ihr Ziel in einem Satz.

Anforderungen: A-03, A-32, A-34, A-60, A-61 · Bildschirme: S01, S02, S03 · Priorität: Muss

### US-03 Verschieben, Serien, Erinnerungen
Als Nutzer möchte ich Termine ziehen und wiederholen, damit Umplanen schnell geht.
- Eine Einheit lässt sich am PC und am Handy auf einen anderen Tag oder eine andere Uhrzeit ziehen.
- Ein Termin lässt sich als Serie anlegen.
- Eine Erinnerung lässt sich je Termin einstellen.

Anforderungen: A-16 · Bildschirme: S01, S02, S03 · Priorität: Muss

### US-04 Ruhe und Erholung
Als Nutzer möchte ich Ruhetag, Schlaf und Sauna eintragen, damit Erholung Platz im Plan hat.
- Schlaf und Sauna sind mit Uhrzeit planbar.
- Ruheeinträge sind optisch von Einheiten unterscheidbar.
- Sie haben keinen Abhaken-Knopf.

Anforderungen: A-14, A-22 · Bildschirme: S01, S02, S03 · Priorität: Muss

### US-05 Trainingslager und Reise
Als Nutzer möchte ich Lager und Reisetage eintragen, damit ich um sie herum plane.
- Beide lassen sich über einen oder mehrere Tage anlegen.
- Sie sind in Wochen- und Monatsansicht erkennbar.

Anforderungen: A-65 · Bildschirme: S01, S03 · Priorität: Kann

### US-06 Wettkampf vorbereiten
Als Nutzer möchte ich einen Wettkampf mit Vorbereitungsphasen planen, damit ich auf den Termin hin trainiere.
- Ein Wettkampf hat Name und Datum.
- Vorbereitungsphasen lassen sich mit Beginn und Ende anlegen.
- Termin und Phasen erscheinen im Kalender.

Anforderungen: A-63 · Bildschirme: S01, S16 · Priorität: Soll

### Epic 2: Workout-Designer

### US-07 Krafteinheit gliedern
Als Nutzer möchte ich eine Einheit aus Blöcken, Sätzen und Übungen bauen, damit sie abbildet, wie ich trainiere.
- Die Ebenen Tag, Einheit, Block, Set/Superset, Übung, Wiederholungen und Gewicht/Intensität sind sichtbar.
- Warm-up, Hauptteil und Cool-down sind eigene Blocktypen.
- Die Einheit erscheint als Zeitleiste mit Blöcken, jede Übung mit Bild.
- Ein Gewichtsfeld erscheint nur bei Übungen mit Gewicht.

Anforderungen: A-07, A-08, A-25, A-39, A-52 · Bildschirme: S05 · Priorität: Muss

### US-08 Pausen und Erholung planen
Als Nutzer möchte ich Pausen sichtbar einplanen, damit der Ablauf stimmt.
- Pausen sind zwischen Sätzen, Intervallen, Übungen, Runden und Blöcken setzbar.
- Jede Pause ist eine Fläche in der Zeitleiste; die Dauer ist ein- und ausblendbar.
- Eine Erholung hat eine Art (Stehen, Gehen, Traben, Rollen) und freiwillig ein Ziel.

Anforderungen: A-09, A-13, A-20, A-56 · Bildschirme: S05, S06 · Priorität: Muss

### US-09 Dauer verstehen
Als Nutzer möchte ich Gesamtdauer und reine Trainingszeit sehen, damit ich weiß, wie viel Zeit ich brauche und wie viel davon Training ist.
- Beide Werte stehen an der Einheit und ändern sich beim Bearbeiten.
- Pausen und Erholung zählen nicht als Trainingszeit.
- Eigens geplante Gehabschnitte im Geh-Lauf-Training zählen als Trainingszeit.

Anforderungen: A-21, A-43, A-57 · Bildschirme: S05, S06, S07 · Priorität: Muss

### US-10 Ausdauereinheit bauen
Als Nutzer möchte ich Einlaufen, Intervalle und Auslaufen planen, damit meine Lauf-, Rad- und Schwimmeinheiten vollständig sind.
- Die drei Abschnitte sind anlegbar, Intervalle auch verschachtelt.
- Bei Lauf und Rad genügt je Abschnitt Dauer oder Distanz; fehlt beides, verlangt die App eine Eingabe.
- Bei reiner Distanz ist erkennbar, dass die Zeit erst nach dem Training zählt.

Anforderungen: A-17, A-48, A-52, A-66 · Bildschirme: S06 · Priorität: Muss

### US-11 Ziele und eigene Bezugswerte
Als Nutzer möchte ich je Abschnitt ein Ziel setzen, damit ich die Intensität treffe.
- Wählbar sind Pace, Zone, Watt oder Gefühl.
- Gefühl wird über eine feste Skala angegeben.
- Eigene Bezugswerte je Sportart sind freiwillig und tragen ein Messdatum.
- Ohne Bezugswert gilt das Ziel nach Gefühl. Die App schätzt nichts.

Anforderungen: A-17, A-51, A-55 · Bildschirme: S06, S17 · Priorität: Soll

### US-12 Mobility- und Yoga-Einheit bauen
Als Nutzer möchte ich Haltungen und Bewegungen mit Seite und Tempo planen, damit die Einheit nicht wie Krafttraining aussieht.
- Haltedauer, Seite, Halten oder Bewegen und Tempo sind angebbar.
- Es erscheinen nur die zur Trainingsart passenden Felder.
- Beide Seiten sind in der Zeitleiste unterscheidbar.

Anforderungen: A-52 · Bildschirme: S07 · Priorität: Muss

### US-13 Koppeltraining
Als Nutzer möchte ich Rad und Lauf als eine Einheit planen, damit der Wechsel zusammenbleibt.
- Rad- und Laufteil stehen direkt nacheinander in einer Einheit.
- In der Wochenlast zählt jeder Teil bei seiner Sportart.

Anforderungen: A-62, A-71 · Bildschirme: S04, S06 · Priorität: Soll

### US-14 Verpflegung einplanen
Als Nutzer möchte ich in langen Einheiten Verpflegung vormerken, damit ich sie nicht vergesse.
- Ein Verpflegungseintrag lässt sich an einer Stelle der Zeitleiste setzen.
- Er ist in der Trainingsansicht sichtbar.

Anforderungen: A-64 · Bildschirme: S06, S12 · Priorität: Kann

### US-15 Vorlagen und Kurzfassung
Als Nutzer möchte ich Einheiten speichern und kürzen, damit ich auch an engen Tagen trainiere.
- Eine Einheit lässt sich als Vorlage speichern und in Dauer und Intensität anpassen.
- Beim Kürzen bleibt der Hauptteil-Block erhalten; andere Blöcke sind zusätzlich markierbar.
- Ohne Markierung bleibt je Sportart ein Hauptblock mit Ziel.
- Bei Mobility und Yoga bleiben beide Seiten und der ruhige Ausklang; erst fallen Zusätze weg, dann Wiederholungen.

Anforderungen: A-24, A-49, A-59, A-70 · Bildschirme: S11 · Priorität: Soll

### Epic 3: Katalog

### US-16 Übung finden
Als Nutzer möchte ich in meinen Worten suchen, damit ich keine Fachnamen kennen muss.
- Die Suche findet Übungen über Umgangssprache.
- Filtern geht über Körperfigur, Gerät und Dauer.
- Ein Treffer lässt sich mit Bild direkt in den Designer übernehmen.

Anforderungen: A-27 · Bildschirme: S08 · Priorität: Muss

### US-17 Übung verstehen
Als Nutzer möchte ich Bild und Warnhinweis sehen, damit ich die Übung richtig ausführe.
- Die Illustration zeigt 2 bis 3 Phasen, den Zielmuskel und den häufigsten Fehler.
- Bei Ausdauer und Beweglichkeit kommt Belastungsschwerpunkt oder Gelenk hinzu.
- Ein Warnsatz steht an der Übung, bis zur Freigabe als Platzhalter gekennzeichnet (O-11).
- Mindestens eine Beispielübung je Kraft, Ausdauer und Beweglichkeit ist so ausgearbeitet.

Anforderungen: A-06, A-18, A-28, A-50 · Bildschirme: S09 · Priorität: Muss

### US-18 Tauschen und ausschließen
Als Nutzer möchte ich Varianten tauschen und Übungen ausschließen, damit der Plan zu mir passt.
- Eine Übung lässt sich im Designer direkt gegen eine Variante tauschen.
- Eine Übung lässt sich persönlich ausschließen.
- Der Ausschluss ist einsehbar und rücknehmbar.

Anforderungen: A-26 · Bildschirme: S05, S09, S17 · Priorität: Soll

### US-19 Eigene Übung anlegen
Als Nutzer möchte ich eigene Übungen anlegen, damit nichts Fehlendes mich aufhält.
- Eine neue Übung ist anschließend auffindbar und verplanbar.
- Sie ist freiwillig als Variante mit Verweis auf die Basisübung markierbar.

Anforderungen: A-19 · Bildschirme: S08, S10 · Priorität: Soll

### US-20 Begriffe nachschlagen
Als Nutzer möchte ich Begriffe antippen, damit ich sie ohne Umweg verstehe.
- Satz, Superset, Zirkel und Block sind antippbar.
- Die Erklärung schließt, ohne dass Eingaben verloren gehen.

Anforderungen: A-29 · Bildschirme: S18 · Priorität: Soll

### Epic 4: Trainieren und Protokollieren

### US-21 Einheit am Handy durchführen
Als Nutzer möchte ich Schritt für Schritt geführt werden und Ist-Werte eintragen, damit ich beim Training nicht suchen muss.
- Aktueller und nächster Schritt sind sichtbar, auch Pausen.
- Ist-Werte lassen sich während der Einheit eintragen.
- Plan- und Ist-Wert sind unterscheidbar.

Anforderungen: A-12, A-15, A-67 · Bildschirme: S02, S12 · Priorität: Muss

### US-22 Training an der Uhr
Als Nutzer möchte ich den aktuellen Schritt am Handgelenk sehen, damit das Handy liegen bleiben kann.
- Die Uhr zeigt Übung oder Abschnitt mit Ziel.
- Eine Pause ist als solche erkennbar.
- Ein Kraft- und ein Laufbeispiel sind durchklickbar.

Anforderungen: A-15 · Bildschirme: S13 · Priorität: Muss

### US-23 Unterbrechen und fortsetzen
Als Nutzer möchte ich an derselben Stelle weitermachen, damit eine Störung nichts kostet.
- Nach dem Unterbrechen führt „Fortsetzen“ zum selben Schritt.
- Das geht bis zur nächsten geplanten Einheit derselben Art.
- Absolvierte Teile zählen an dem Tag, an dem sie trainiert wurden.

Anforderungen: A-23, A-47, A-68 · Bildschirme: S02, S12 · Priorität: Muss

### US-24 Nachtragen und vergleichen
Als Nutzer möchte ich nachträglich erfassen und mit dem Plan vergleichen, damit ich sehe, was wirklich passiert ist.
- Jede Einheit lässt sich nachträglich mit Ist-Werten füllen.
- Plan und Ist stehen nebeneinander.
- Nirgends erscheinen Serien-Zähler.

Anforderungen: A-12, A-37, A-67 · Bildschirme: S14 · Priorität: Muss

### Epic 5: Belastung und Auswertung

### US-25 Wochenlast sehen
Als Nutzer möchte ich meine Last je Sportart sehen, damit ich nichts Unvergleichbares addiere.
- Kraft: Sätze mit Gewicht. Lauf und Rad: Stunden und Kilometer. Schwimmen: Stunden und Meter. Mobility/Dehnen und Yoga/Yin: Minuten.
- Gezählt werden die letzten 7 Tage.
- Gesamtstunden sind als reine Information abgesetzt.

Anforderungen: A-30, A-38, A-44, A-53 · Bildschirme: S04 · Priorität: Muss

### US-26 Folgen einer Änderung sehen
Als Nutzer möchte ich vor dem Verschieben die Folge sehen, damit ich bewusst umplane.
- Beim Planen oder Verschieben erscheint die Last vorher und nachher mit Hinweis.
- Alle Sportarten stehen nebeneinander.
- Die Vorschau blockiert nichts und ist keine Warnung.

Anforderungen: A-30, A-46, A-58 · Bildschirme: S01, S02, S04 · Priorität: Muss

### US-27 Vor zu schneller Steigerung gewarnt werden
Als Nutzer möchte ich eine Warnung nach tatsächlich Trainiertem, damit ich gegensteuern kann.
- Verglichen werden die letzten 7 Tage mit dem Schnitt von 4 Wochen.
- Die Warnung nennt die betroffene Sportart.
- Sie lässt sich schließen und sperrt keine Funktion.

Anforderungen: A-31, A-45, A-58, A-69 · Bildschirme: S04 · Priorität: Muss

### US-28 Training grafisch auswerten
Als Nutzer möchte ich Verlauf und Belastung als Bild sehen, damit ich Muster erkenne.
- Verlaufsdiagramm und Körperansicht der belasteten Muskeln sind vorhanden.
- Es gibt eine Gelenkansicht zusätzlich zur Muskelansicht.
- Ausdauereinheiten zeigen ein Intensitätsprofil, die Woche eine Zonenverteilung.

Anforderungen: A-10, A-39, A-54 · Bildschirme: S06, S15 · Priorität: Soll

## Nicht im Prototyp

| ID | Grund |
|---|---|
| A-04 | Alle Übungen vorzuhinterlegen braucht es nicht, um die Bedienung zu erleben. Beispieleinträge reichen. |
| A-05 | Die Breite des Katalogs wird nur angedeutet. |
| A-35 | Das gründliche Füllen ist Inhaltsarbeit außerhalb des Prototyps. |
| A-41 | Recherche und Bestätigung der Listen sind ein Arbeitsprozess, kein Bildschirm. |
| A-42 | Entwurf, Pflege und Freigabe sind ebenfalls ein Prozess. Die Warnsätze bleiben offen (O-11). |

A-33 und A-36 sind gestrichen. Alle übrigen A-IDs stehen an mindestens einer Story.

## Offene Fragen

**An den Auftraggeber, vor dem Start**
1. Heißt „Prototyp“ ein klickbarer Figma-Prototyp oder eine lauffähige App? Bei einer App: Startet damit die Entwicklungsphase (R-01, R-04)?
2. Falls ja: O-11 sah die Warnsätze **vor** dem Entwicklungsstart vor. Reichen für den Prototypen Platzhalter?

**Lücken in den Anforderungen**

3. Ab welcher Steigerung wird gewarnt (A-31)? Was gilt, solange keine 4 Wochen Daten da sind, und zählen die letzten 7 Tage in den Schnitt hinein (A-69)?
4. Welche 7 Tage zeigt die Vorschau, wenn ich eine Einheit in drei Wochen verschiebe (A-38, A-46)?
5. Wie zählen Kraftsätze ohne Gewicht, etwa Klimmzüge oder Liegestütze (A-53)?
6. Welche feste Skala gilt für „Gefühl“ (A-51)?
7. Was soll die Uhr können: nur anzeigen oder auch Ist-Werte erfassen und unterbrechen (A-15)?
8. Welche Angaben braucht ein Verpflegungseintrag (A-64)?
9. Sind die Vorbereitungsphasen fest vorgegeben oder frei benennbar (A-63)?
10. Genügt bei Schwimmabschnitten wie bei Lauf und Rad Dauer oder Distanz (A-66)?
11. Was passiert mit einer unterbrochenen Einheit, wenn keine weitere derselben Art geplant ist (A-47)?

## Beiträge

### `engineering-teamleiter`
**Urteil:** Was davon ist Stufe eins? „Muss“ bei fast allem heißt nichts, deshalb schlage ich Stufen vor; die Priorität entscheidet `product-owner`.

**Stufen (mit Abhängigkeiten)**
1. US-29, 01, 02, 03a, 07, 08, 09, 10, 12, 16, 17
2. US-21, 23, 24, 25, 26, 27, 15a (US-26/27 brauchen US-25; US-25 braucht Ist-Werte aus US-24)
3. Rest; bei „nur die Hälfte“ zuerst streichen: US-05, 06, 13, 14, 19, 20

**Änderungen**
- **Neu US-29 Beispieldaten:** mindestens vier Vorwochen (A-69), zwei Einheiten an einem Tag, eine Unterbrechung, eine Warnung.
- **US-03 teilen:** a Verschieben; b Serien/Erinnerungen (Stufe 3).
- **US-11 teilen:** Ziel setzen (A-17, A-51) in US-10; Bezugswerte bleiben Soll.
- **US-15 teilen:** a Kürzen wird Muss (Ablauf „Umplanen“); b Vorlagen Soll.
- **US-21 teilen:** Kraft / Ausdauer.
- **US-28 teilen:** Verlauf/Muskeln / Gelenke/Zonen; Intensitätsprofil zu US-10.
- **US-22:** Stufe 3, für die vier Abläufe nicht nötig.
- **US-26:** Gilt die Vorschau auch beim Kürzen? Frage, A-46 nennt es nicht.

**Risiko:** 18 Bildschirme, teils doppelt für Handy und PC. Folge: Mockups laufen auseinander. Gegenmaßnahme: je Stufe abnehmen; Stories und Figma-Stand im Projekt festhalten (R-02, R-03).

**Nicht umsetzungsreif**
- US-06: Phasenbenennung offen (Frage 9).
- US-10: Schwimmabschnitte ungeklärt (Frage 10).
- US-11: Skala fehlt (Frage 6).
- US-14: Inhalt des Eintrags fehlt (Frage 8).
- US-22: Funktionsumfang der Uhr offen (Frage 7).
- US-23: Ende ohne Folgetermin offen (Frage 11).
- US-25: Sätze ohne Gewicht ungeklärt (Frage 5).
- US-26: Zeitfenster der Vorschau fehlt (Frage 4).
- US-27: Ohne Schwelle nicht prüfbar (Frage 3).

### `software-architekt`
**Urteil:** Solide Kästchen, aber zwischen einigen fehlen die Linien, vor allem zwischen Vorlage, Termin und absolvierter Einheit (A-12, A-16, A-24). Das lässt sich später schwer zurücknehmen.

**Änderungen**
- **US-03 teilen:** Verschieben / Serien / Erinnerungen. Serien, Frage: Gilt eine Änderung für einen Termin oder auch für folgende?
- **US-24 ergänzen:** „Spätere Änderungen an Vorlage, Serie oder Übung lassen absolviertes Plan und Ist unverändert.“ Als Vorschlag zu A-12 bestätigen lassen.
- **US-02/US-13:** Eine Koppeleinheit hat zwei Sportarten; je Teil kennzeichnen (A-71).
- **US-09/US-26:** Bei reiner Distanz Dauer und Vorschau als unvollständig kennzeichnen (A-66).
- **US-10/US-15, Frage:** Ist Einlaufen dasselbe wie der Blocktyp Warm-up (A-17, A-25)?
- **US-18/US-19:** Eigene Varianten erscheinen beim Tauschen. Frage: Bleiben Sätze und Gewicht? Was passiert mit bereits verplanten ausgeschlossenen Übungen?
- **US-23:** „Unterbrochen“ und „abgebrochen“ trennen (A-47, A-68). Frage: Heißt „gleiche Art“ Sportart?
- **US-26:** „Hinweis“ und „Warnung“ sichtbar unterscheiden. Frage: Vorschau auch beim Kürzen (A-46)?

**Nicht umsetzungsreif**
- **US-03:** Reichweite von Serienänderungen ist offen.
- **US-18:** Folgen von Tausch und Ausschluss sind ungeklärt.
- **US-22:** Der Funktionsumfang der Uhr fehlt.
- **US-23:** Die Fortsetzungsfrist hängt am undefinierten Wort „Art“.
- **US-24:** Ohne Regel zum Planstand ist der Vergleich nicht verlässlich.
- **US-27:** Warnschwelle und Verhalten ohne vier Wochen Daten fehlen.
- **US-28:** Was das Verlaufsdiagramm über die Zeit zeigt, ist offen.

### `senior-entwickler`
**Änderungen**

- **US-03** teilen: Verschieben, Serie, Erinnerung. Frage: Ändert Ziehen einen Serientermin oder alle? Vorschlag: 07:00 bleibt nach der Uhrumstellung 07:00.
- **US-04**: Schlaf 23:00–07:00 erscheint an beiden Tagen.
- **US-08**: Pause ohne Dauer verlangt Eingabe (A-48).
- **US-10**: 0 Wiederholungen ist nicht speicherbar.
- **US-15** teilen: Vorlage, Kürzen. Frage: Zielzeit 20 Minuten, Hauptteil 40: Was dann?
- **US-18**: Frage: Was passiert mit ausgeschlossenen Übungen in Plänen und Vorlagen?
- **US-19**: Ohne Name kein Speichern. Frage: Welches Bild (A-39)?
- **US-21**: Übersprungen heißt „nicht erfasst“, nicht 0.
- **US-23**: Auch nach App-Schließen gleicher Schritt. Fragen: Läuft die Pause weiter? Was heißt „gleiche Art“? Geht Training ohne Netz?
- **US-24**: Frage: Lässt sich Ungeplantes erfassen?
- **US-25**: Leere Woche zeigt je Sportart 0.
- **Beispieldaten**: mindestens fünf Wochen Verlauf, sonst ist US-27 nicht vorführbar.

**Nicht umsetzungsreif**

- **US-09**: Unklar ist, woher ein Satz „8 Wiederholungen“ seine Dauer bekommt und was bei „5 km“ als Gesamtdauer steht.
- **US-11**: Unklar ist, ob „5:30 min/km“ oder eine Zone ohne hinterlegten Bezugswert wählbar ist.
- **US-22**: Anzeigen oder auch bedienen ist offen (Frage 7).
- **US-23**: „Derselben Art“ und das Ende ohne Folgetermin sind offen (Frage 11).
- **US-26**: Das Vorschaufenster ist undefiniert (Frage 4).
- **US-27**: Ohne Schwelle weiß niemand, ob 3 Stunden nach durchschnittlich 2 warnen (Frage 3).

### `junior-entwickler`
**Urteil:** Cool, die vier Abläufe verstehe ich sofort. Bei ein paar Kriterien hätte ich aber das Falsche gebaut.

**Änderungen**
- **Neu:** Story „Beispielwoche“ mit Superset, Zirkel, Geh-Lauf, Abschnitt nur mit Distanz und zwei Einheiten an einem Tag.
- **US-07:** Durchgehend „Satz“ statt mal „Set“.
- **US-09:** Beispiel ergänzen: „1 min Traben, 2 min Gehen“. Gehen als Abschnitt (zählt, A-57) und als Erholung (zählt nicht) muss unterscheidbar sein.
- **US-15:** In „Vorlage“ und „Kurzfassung“ teilen, mit Vorher-nachher-Beispiel.
- **US-20:** Zusätzlich Zone, Pace, Watt, Koppeltraining, Yin, Wochenlast; antippbar dort, wo das Wort steht.
- **US-26:** Beispieltext für den „Hinweis“, damit er sich von der Warnung unterscheidet.
- **US-28:** In Verlauf, Muskeln/Gelenke und Intensität/Zonen teilen.

**Nicht umsetzungsreif**
- **US-09:** Bei reiner Distanz (A-66) ist offen, was Gesamtdauer und Trainingszeit vorher anzeigen.
- **US-15:** Ich lese nicht eindeutig, ob eine Markierung den Hauptteil ergänzt oder ersetzt (A-49/A-70).
- **US-16:** „Körperfigur“ und „Dauer“ einer Übung verstehe ich nicht sicher.
- **US-23:** „Gleiche Art“ kann Sportart oder genauer Einheitstyp heißen.
- **US-25:** „Sätze mit Gewicht“: Anzahl samt Gewicht, oder zählen nur Sätze mit Gewicht?
- **US-27:** Ohne Schwelle weiß niemand, wann gewarnt wird.
- **US-28:** „Verlauf“ wovon?

**Darf ich kurz dumm fragen?**
Was sieht jemand, der „Zone 2“ liest, aber keine Bezugswerte hinterlegt hat (A-55)?

### `ui-ux-entwickler`
**Urteil:** Die vier Abläufe tragen, aber zwischen Kalender und Designer fehlt die Tür: ein Bildschirm für die geöffnete Einheit. Und Navigation und leere Zustände hat noch keiner gezeichnet. (Figma habe ich in dieser Runde nicht bearbeitet, hier steht die Vorlage dafür.)

## Was mir wichtig ist

### Navigation (Vorschlag)
- **Handy:** unten Kalender · Katalog · Last · Mehr (Vorlagen, Wettkampf, Einstellungen), „+“ rechts unten am Daumen.
- **PC:** dieselben Punkte als linke Leiste.

### Bildschirme, von oben nach unten
- **S01:** Datum und Tag/Woche/Monat → Kalenderraster → rechts Wochenlast. Leer: „+ Einheit“, „Aus Vorlage“.
- **S02:** Umschalter Tag/Woche/Monat (fehlt im Entwurf, A-15/A-16) → Fortsetzen-Karte, falls offen → Zeitraster → „+“.
- **S19 neu, Einheit:** Titel, Ziel → Gesamt-/Trainingszeit → Zeitleiste → unten „Starten“, daneben Bearbeiten, Kürzen, Nachtragen.
- **S03:** Art wählen → nur passende Felder → Zeit, Serie, Erinnerung → Speichern.
- **S04:** Zeitraum → je Sportart eine Zeile (A-53) → Warnung an ihrer Zeile → Gesamtstunden abgesetzt.
- **S05–S07:** Kopf mit Ziel und beiden Zeiten → Zeitleiste → gewählter Block mit seinen Feldern → „+ Übung/Abschnitt/Pause“.
- **S08:** Suche → Filter → Treffer mit Bild; ohne Treffer „Eigene Übung anlegen“.
- **S09:** Bildphasen → Warnsatz → Muskel/Gelenk → Varianten, Ausschließen.
- **S10:** Name → Sportart → freiwillig Basisübung.
- **S11:** Vorlagen → Kurzfassung mit Vorher/Nachher-Zeitleiste.
- **S12:** Fortschritt → Bild, Schritt, Ziel → nächster Schritt → unten groß „Fertig“, klein „Unterbrechen“.
- **S13:** Schritt, Ziel, Pausenzustand.
- **S14:** je Zeile Plan links, Ist rechts.
- **S15:** Zeitraum → Verlauf → Körper/Gelenke → Zonen.
- **S16:** Name, Datum → Phasen als Balken.
- **S17:** Bezugswerte mit Datum → Ausgeschlossenes.
- **S18:** Einblendung von unten, kein eigener Bildschirm.

### Stories
- **US-01:** Kriterium: leerer Kalender zeigt beide Einstiege.
- **US-02:** Kriterium: Die Monatsansicht zeigt bei vollem Tag „+1“.
- **US-03 teilen:**
  - 03a Verschieben: langes Drücken und Ziehen; zusätzlich „Verschieben…“ ohne Ziehen (Vorschlag).
  - 03b Serie: „Nur dieser Termin oder die ganze Serie?“ Bei Outlook hatten wir genau das.
  - 03c Erinnerung.
- **US-04:** Kriterium: Ruhetag ganztägig, Schlaf über Mitternacht.
- **US-07:** Kriterium: Blöcke und Übungen per Ziehen umsortieren.
- **US-08:** Kriterium: Antippen der Pausenfläche öffnet die Dauer.
- **US-21:** Kriterium: Planwert mit einem Tipp als Ist bestätigen; Unbestätigtes zählt nicht (Vorschlag).
- **US-23:** Kriterium: Fortsetzen-Karte oben im Kalender.
- **US-26:** Die Vorschau läuft beim Ziehen oben mit und bleibt nach dem Loslassen mit „Rückgängig“ stehen.
- **US-28 teilen:** 28a Verlauf und Muskeln; 28b Gelenke, Intensitätsprofil, Zonen.
- **US-29 neu, „Einheit öffnen“** (A-01, A-02, S19, Muss): Aus dem Kalender sind Gliederung, Starten, Bearbeiten, Kürzen und Nachtragen erreichbar.

## Was mir fehlt oder mich stört
- **Kraftdauer:** Wiederholungen haben keine Dauer. Woraus entstehen Gesamt- und Trainingszeit (A-21)? Muss ich nach A-48 je Satz eine Zeit tippen? Wie viele Tipps wären das!
- **Distanzabschnitte:** Was steht als Gesamtdauer da, solange die Zeit offen ist (A-66)?
- **Löschen** von Terminen kommt in keiner Story vor.

## Fragen (zusätzlich zu deinen)
- **Auftraggeber:** Wie entsteht die Dauer einer Krafteinheit?
- **Auftraggeber:** Braucht die Serie neben „dieser“ und „alle“ auch „diesen und folgende“?
- **Auftraggeber:** Sollen Termine löschbar sein, bei Serien mit derselben Wahl?

## Nicht umsetzungsreif
- **US-03:** Der Umfang der Serienänderung ist offen und drei Funktionen stecken in einer Story.
- **US-06:** Ob die Phasen fest oder frei benennbar sind, ist offen.
- **US-09:** Für Kraft und reine Distanz ist unklar, welche Dauer angezeigt wird.
- **US-10:** Für Schwimmen ist offen, ob Dauer oder Distanz genügt.
- **US-11:** Die Gefühlsskala fehlt.
- **US-14:** Die Angaben eines Verpflegungseintrags fehlen.
- **US-22:** Ob die Uhr nur anzeigt oder auch bedient wird, ändert den ganzen Bildschirm.
- **US-23:** Der Fall ohne nächste Einheit derselben Art ist offen.
- **US-25:** Die Zählung von Sätzen ohne Gewicht ist offen.
- **US-26:** Welche 7 Tage die Vorschau zeigt, ist offen.
- **US-27:** Ohne Schwelle und Regel für fehlende Daten lässt sich kein Warnzustand mit Beispielwerten festlegen.
- **US-28:** Erst nach der Teilung ist der Umfang überschaubar.

### `senior-tester`
**Urteil:** Sauberer Entwurf, aber bei den Rechenregeln sehe ich oft nicht, woran „richtig“ erkennbar ist. Interessant.

**Änderungen**
- **US-03:** Kriterium: Abgebrochenes Ziehen lässt den Termin unverändert. Frage: Ändert Verschieben in einer Serie einen Termin oder alle?
- **US-04:** Schlaf über Mitternacht erscheint an beiden Tagen. Frage: Welche Dauer gilt bei Zeitumstellung?
- **US-09:** Prüfbeispiele: 10 min Einlaufen, 3 × (4 min Lauf + 2 min Trabpause), 5 min Auslaufen = 33 gesamt, 27 Training. Geh-Lauf 5 × (2 + 1 min) = 15/15. Frage: Was gilt bei reiner Distanz oder Kraftsätzen ohne Dauer (A-48)?
- **US-15:** teilen in Vorlage (A-24) und Kürzen (A-49, A-59, A-70).
- **US-23:** Kriterien: Abbruch mitten in der Pause; erfasste Ist-Werte bleiben; Sätze vor und nach Mitternacht zählen am jeweiligen Tag.
- **US-25:** Fragen: Sind 7 Tage Kalendertage oder 168 Stunden? Zeigt S04 nur Ist oder auch Plan?
- **US-27:** Fragen: Stunden oder Kilometer? Was gilt bei Schnitt null?

**Nicht umsetzungsreif**
- **US-09:** Die Dauerberechnung hat für Distanz und Kraft kein erwartetes Ergebnis.
- **US-11:** Die Gefühlsskala fehlt.
- **US-14:** Der Inhalt eines Verpflegungseintrags ist unbekannt.
- **US-15:** Es fehlt, wie weit gekürzt und wie Intensität angepasst wird.
- **US-22:** Unklar ist, ob die Uhr nur anzeigt.
- **US-23:** Offen ist, was ohne nächste gleichartige Einheit oder genau bei deren Beginn gilt.
- **US-25:** Zeitfenster und Sätze ohne Gewicht sind ungeklärt.
- **US-26:** Der Vorschauzeitraum bei späteren Terminen fehlt.
- **US-27:** Ohne Schwelle kann ich weder knapp darunter noch knapp darüber prüfen.

### `junior-tester`
**Sorry, ich hab einfach mal überall draufgedrückt** (auf dem Papier). Oft wüsste ich nicht, wie ich wieder zurückkomme.

**Änderungen**
- **US-01:** Ergänzen: Ein leerer Tag zeigt sichtbar, wie ich eine Einheit anlege.
- **US-02:** Ergänzen: Zweimal auf „Speichern“ tippen ergibt nur eine Einheit. Frage: Wie lösche ich eine?
- **US-03:** Serien und Erinnerungen abtrennen. Fragen: Kann ich versehentliches Ziehen rückgängig machen? Ändere ich einen Serientermin oder alle?
- **US-04:** Ergänzen: Schlaf von 23 bis 7 Uhr ist an beiden Tagen zu sehen.
- **US-07:** Fragen: Bleibt alles, wenn ich mittendrin zurückgehe? Darf man 500 kg oder 0 Sekunden Pause eingeben?
- **US-10:** Frage: Was gilt, wenn ich Dauer und Distanz eintrage?
- **US-15:** Ergänzen: Die Kurzfassung überschreibt das Original nicht.
- **US-20:** Priorität Muss. Auch Zone, Pace, Koppel und „Erholung“ antippbar machen.
- **US-21:** Ergänzen: Vertippte Werte kann ich noch in der Einheit ändern. Frage: Darf ich Schritte überspringen?
- **US-26:** Ergänzen: In der Vorschau wähle ich „Übernehmen“ oder „Zurück“.

**Nicht umsetzungsreif**
- **US-03:** Ohne Antwort zu Serien weiß niemand, was mein Ziehen verändert.
- **US-21:** Mir fehlt, wie eine Einheit endet und was dann mit ausgelassenen Schritten passiert.
- **US-22:** Unklar ist, ob ich an der Uhr etwas drücken kann.
- **US-23:** Ich verstehe nicht, wann etwas „unterbrochen“ und wann „abgebrochen“ ist, etwa wenn ich das Handy einfach weglege.
- **US-27:** „Zu schnell“ hat noch keine Grenze, also weiß ich nicht, wann die Warnung kommen soll.

### `mobile-entwickler`
**Änderungen**

- **US-23, Kriterien ergänzen:** Nach Anruf, leerem Akku oder Absturz geht es am selben Schritt weiter, eingetragene Ist-Werte sind noch da (A-23). S02 zeigt „Fortsetzen“ auf den ersten Blick.
- **US-21, ergänzen:** „Unterbrechen“ und „Beenden“ sind unterscheidbar, Absolviertes bleibt gezählt (A-68). Schritt und Eingabe sind verschwitzt und in Bewegung mit einem Blick und großen Zielen bedienbar (Designvorgabe von mir).
- **US-22 teilen:** 22a Anzeigen: Schritt, Ziel, Pause, Seite. 22b Erfassen und Unterbrechen: erst nach Frage 7. Das sieht sonst auf der Uhr niemand: S13 bekommt je ein Bild pro Zustand, nicht alle Felder auf eines.
- **US-14:** S13 ergänzen. Beim Laufen liegt das Handy nicht vor mir.
- **US-03 teilen:** Verschieben, Serien, Erinnerungen.

**Neue Fragen (Lücken)**

- Muss Training ohne Empfang funktionieren, auch nur mit Uhr ohne Handy?
- Was gilt, wenn Handy, PC und Uhr verschiedene Stände haben?
- Läuft eine Pause während der Unterbrechung weiter?
- Wann und wo erinnert die App: Handy, Uhr, PC?
- Verschiebt man bei Serien einen Termin oder alle?
- Kommen Ist-Distanz und -Zeit von der Uhr oder tippe ich sie ein?

**Nicht umsetzungsreif**

- **US-03:** Zeitpunkt und Gerät der Erinnerung sowie das Verhalten von Serien sind offen.
- **US-21:** Ohne Antwort zu Empfang und Ist-Erfassung ist der Ablauf beim Training nicht festgelegt.
- **US-22:** Solange unklar ist, ob die Uhr nur anzeigt oder auch erfasst, kann S13 nicht entworfen werden.
- **US-23:** Pausenverhalten, Gerätewechsel und der Fall ohne nächste Einheit (Frage 11) fehlen.

### `security-experte`
**Urteil:** Solide, aber alles wird angelegt und kaum etwas wieder gelöscht. Schlaf, Sauna, Ziele und Ist-Werte sind persönliche Daten (A-12, A-14).

**Änderungen**
- **US-03:** Frage: Gilt Ändern oder Löschen für einen Serientermin, alle oder alle folgenden? Darf eine Erinnerung „Sauna“ oder „Schlaf“ auf dem Sperrbildschirm zeigen?
- **US-04:** Ergänzen: Für Schlaf und Sauna wird nichts über den Kalendereintrag Hinausgehendes abgefragt (A-14). Was nie erhoben wird, kann nicht verloren gehen.
- **US-11:** Ergänzen: Bezugswerte sind änderbar und löschbar; danach gilt „Gefühl“ (A-55).
- **US-21:** Ergänzen: Eingetragene Ist-Werte bleiben beim Unterbrechen erhalten (A-23, A-67).
- **US-19, US-24:** Lücke: Darf man eigene Übungen und Ist-Werte löschen? Was geschieht dann mit Verlauf und Wochenlast?
- **Beispielwoche:** nur erfundene Werte, auch in Figma (R-02).
- **Neu, US-29, nur nach Ja des Auftraggebers:** „Daten exportieren und vollständig löschen“. Dafür gibt es bisher keine A-ID.

**Fragen an den Auftraggeber**
- Was passiert, wenn das Handy weg ist: Was muss erhalten bleiben, wer darf es sehen?
- Sollen Handy, PC und Uhr denselben Stand zeigen (A-15)?

**Nicht umsetzungsreif**
- **US-03:** Das Verhalten beim Ändern und Löschen von Serien ist offen.
- **US-22:** Unklar ist, ob die Uhr Daten nur anzeigt oder auch erfasst.
- **US-23:** Ohne nächste Einheit derselben Art fehlt das Ende der Fortsetzbarkeit (A-47).
- **US-24:** Korrigieren und Löschen von Ist-Werten sind ungeklärt.
- **US-27:** Warnschwelle und Verhalten bei weniger als 4 Wochen Daten fehlen.

### `illustrator`
**Erst die Regeln, dann die Figur.**

**Neu: US-29 Bildregeln** (Muss, vor den Mockups; A-10, A-18, A-39, A-50)
- Figur, Blickwinkel je Übung, Farben, Phasenfolge und Seitenangabe sind festgelegt.
- Zielmuskel, Gelenk/Belastungsschwerpunkt und Fehler sind unterscheidbar markiert.
- Je eine Musterzeichnung für Kraft, Ausdauer und Beweglichkeit ist vom Auftraggeber abgenommen.

**US-17 teilen:** 17a Bild, 17b Warnsatz.
- 17a: 2 bis 3 Phasen nach US-29. Zielmuskel und Fehler werden vorher fachlich geprüft (`physiotherapeut`).
- Vorschlag: Nur die Muster ausarbeiten, sonst gekennzeichnete Platzhalter (Aufwand, A-06).

**US-12, US-16, US-21:** ergänzen: Jede Übung erscheint mit Bild (A-39).

**US-18:** ergänzen: Beim Tauschen zeigen beide Varianten ihr Bild aus demselben Blickwinkel.

**US-19:** ergänzen: Die Übung hat auch ein Bild (A-39). Frage: Woher? Basisbild, Platzhalter oder eigenes?

**US-22:** ergänzen: Übung mit Bild (A-39). Frage: Reicht auf der Uhr eine einzelne Phase, obwohl A-18 2 bis 3 verlangt?

**US-28 teilen:** 28a Verlauf, Muskeln, Gelenke (S15); 28b Intensitätsprofil (S06), Zonenverteilung (S15).
- Fragen: Welchen Zeitraum zeigen Muskel- und Gelenkansicht? Wie werden Pace-, Watt- und Gefühlsziele den Zonen zugeordnet, ohne zu schätzen (A-55)?

**Nicht umsetzungsreif**
- **US-17:** Ohne Bildregeln und geprüften Fehler wird jede Figur zweimal gezeichnet.
- **US-19:** Die Bildquelle für eigene Übungen fehlt.
- **US-22:** Die Bilddarstellung auf der Uhr ist ungeklärt.
- **US-28:** Für Gelenkansicht und Zonen ist offen, was genau sie zeigen.

### `barrierefreiheit-experte`
**Querkriterium für alle Mockups** (Vorschlag, bisher keine Anforderung): Keine Information nur über Farbe, immer zusätzlich Wort, Symbol oder Muster. Jeder Frame wird in Graustufen gegengeprüft. Geht das auch ohne Farbe?

**Änderungen**
- **US-01/US-04, S01/S02:** Einheit, Sportart und Ruhe tragen auch in der Monatsansicht Symbol oder Kürzel.
- **US-03 teilen:** 03a Verschieben, 03b Serie und Erinnerung. 03a ergänzen (Vorschlag): Alternative zum Ziehen (A-16) über „Verschieben“ mit Datum und Uhrzeit in S03.
- **US-07/US-08, S05/S06:** Blocktypen beschriftet. Pausenflächen (A-13) mit Muster und „Pause“, auch bei ausgeblendeter Dauer.
- **US-11/US-28:** Zonen mit Nummer und Name, Diagramme direkt beschriftet (A-54).
- **US-17, S09:** Zielmuskel schraffiert und benannt, Fehlerbild mit Symbol und „Fehler“ (A-18).
- **US-21/US-23, S12:** Große Flächen für Abhaken, „Unterbrechen“ und „Fortsetzen“; Abhaken rücknehmbar. „Plan“ und „Ist“ ausgeschrieben. Lies das beim Sprinten.
- **US-22, S13:** Pause mit Wort und eigener Form, ein Schritt je Anzeige.
- **US-26/US-27, S04:** Vorher/Nachher mit Zahlen und Richtungspfeil; Warnung mit Symbol und Text.
- **US-28 teilen:** 28a Verlauf, Profil, Zonen; 28b Muskel- und Gelenkansicht.

**Frage an den Auftraggeber:** Soll das Pausenende hörbar, sichtbar und fühlbar sein? A-09 regelt nur die Planung.

**Nicht umsetzungsreif**
- **US-03:** Ohne Ersatz fürs Ziehen ist Verschieben bei zittrigen Händen ungeklärt.
- **US-11:** Die Gefühlsskala fehlt (Frage 6).
- **US-21:** Pausenende und Abhaken sind nicht beschrieben.
- **US-22:** Der Funktionsumfang der Uhr ist offen (Frage 7).
- **US-26:** Der Vorschauzeitraum ist offen (Frage 4).
- **US-27:** Warnschwelle und Datenmangel sind ungeklärt (Frage 3).
- **US-28:** Zu groß für eine Story.

### `betriebs-ingenieur`
**Änderungen**

- **US-01, Kriterium ergänzen:** Am PC Geplantes ist am Handy sichtbar, am Handy Erfasstes am PC (A-12, A-15).
- **US-03, ergänzen:** Serie ändern oder löschen lässt absolvierte Termine samt Ist-Werten unberührt (A-12). *Lücke:* Gilt eine Änderung für einen, alle folgenden oder alle Termine? Lässt sich versehentliches Ziehen oder Löschen zurücknehmen?
- **US-15, ergänzen:** Kürzen oder Anpassen überschreibt die Vorlage nicht ungefragt. Vorlagenänderungen lassen Absolviertes unverändert (A-12, A-24).
- **US-18, ergänzen:** Ausschließen verändert keine Vergangenheit (A-12, A-26). *Lücke:* Und bereits Geplantes?
- **US-19, ergänzen:** Eigene Übung ändern oder entfernen erhält den Verlauf. Katalogänderungen lassen eigene Übungen und Pläne unberührt (A-19, A-42).
- **US-23, ergänzen:** Eingetragene Werte bleiben nach Schließen der App und nach Ablauf der Fortsetzungsfrist erhalten (A-23, A-68).
- **US-24, ergänzen:** Spätere Planänderungen ändern nicht den Plan, mit dem das Ist verglichen wurde (A-12).
- **US-27, ergänzen:** Beispieldaten umfassen mindestens fünf Wochen. Eine Beispielwoche warnt vor gar nichts (A-69).

**Fragen an den Auftraggeber** (noch keine Story, weil keine Anforderung)

- Was darf nie weg sein, und wie viel darf schlimmstenfalls fehlen?
- Handy im See: Was erwartest du zurück?
- Brauchst du Sicherung und Wiederherstellung, und wer merkt, wenn sie nicht läuft?
- Wie viele Jahre Verlauf willst du sehen (US-28)?

**Nicht umsetzungsreif**

- **US-03:** Ungeklärt ist, was Serienänderungen mit einzelnen Terminen machen.
- **US-23:** Ohne nächste Einheit derselben Art fehlt das Fristende (Frage 11).
- **US-26:** Für künftige Verschiebungen ist der 7-Tage-Zeitraum offen (Frage 4).
- **US-27:** Ohne Schwelle ist die Warnung nicht prüfbar (Frage 3).

### `daten-ingenieur`
**Urteil:** Ordentlich geschnitten, aber die Beispieldaten sind noch Wildwuchs. Woran erkennen wir Gleichheit?

**Änderungen**
- **Neu US-29 Beispieldaten (S01–S15):** 4 Wochen Vorgeschichte plus Beispielwoche (A-69), ein Tag mit zwei Einheiten, eine Unterbrechung, eine Steigerung mit Warnung. Jede Übung hat überall denselben Namen, dasselbe Bild und dieselben Werte, als „Beispiel“ gekennzeichnet.
- **US-16 (S08):** Ergänzen: Je Beispielübung sind Name, Umgangswort, Muskel, Gerät und Dauer gepflegt. Die geprüften Tabellenköpfe haben weder Umgangswort noch Dauer.
- **US-17 (S09):** Beispiele für Lauf und Beweglichkeit getrennt ausarbeiten, dazu eine Kettlebell-Übung (A-05).
- **US-18 (S05, S09):** Ergänzen: Basis und Variante sind in beide Richtungen tauschbar. Ob Geschwistervarianten dazugehören, ist eine Frage.
- **US-19 (S10):** Ergänzen: Sportart und „mit/ohne Gewicht“ angeben (A-52, A-53).
- **US-28 (S15):** Jede Beispielübung braucht Muskel- und Gelenkzuordnung.

**Katalogbefund:** Stichprobe mit 9 Namen: Jefferson Curl und Cossack Squat stehen je in zwei Listen. Sichere Namensdubletten; ob fachlich gleich, ist offen. Für den Prototyp je einen Eintrag wählen; Listen ändern nur mit Freigabe (A-42).

**Fragen an den Auftraggeber**
- Was bedeutet „Dauer“ bei der Suche nach einer Übung (A-27)?
- Soll die App bei eigenen Übungen auf ähnliche Namen hinweisen? Das verlangt bisher keine Anforderung.

**Nicht umsetzungsreif**
- **US-16:** Für den Filter „Dauer“ fehlen Bedeutung und Daten.
- **US-18:** „Variante“ ist nicht eindeutig abgegrenzt.
- **US-25:** Die Zählung von Sätzen ohne Gewicht ist offen.
- **US-27:** Ohne Warnschwelle lässt sich kein verlässlicher Beispielfall festlegen.

### `ux-designerin`
**Urteil:** Seufz. Ordentliche Liste, aber damit kann man eine Tabelle mit Rundungen bauen.

**Änderungen**
- **US-01 ergänzen (A-10):** Dauer und Intensität sind am Termin ohne Lesen und ohne Farbe erkennbar. Der leere Kalender beim ersten Öffnen zeigt den Weg zur ersten Einheit.
- **US-03 teilen:** Ziehen / Serie und Erinnerung. Am Handy darf Scrollen nichts verschieben; Ziehen ist rückgängig zu machen.
- **US-07 ergänzen (A-08):** Der Ebenenpfad bleibt sichtbar, jede Ebene ist mit einem Tipp erreichbar. Handy und PC bekommen eigene Mockups.
- **US-08 ergänzen (A-13):** Die Pausenfläche gilt auch in S12 und S13; ihr Ende ist ohne Ton erkennbar.
- **US-21 teilen:** Führen / Ist erfassen. Planwert vorbelegt, ein Tipp bestätigt, große Ziele, keine Pop-ups.
- **US-24:** Am Handy Plan und Ist in derselben Zeitleiste überlagern statt zwei Tabellenspalten.
- **US-26/27:** Vorschau als Vorher-nachher-Balken neben dem Kalender, ohne ihn zu verdecken. Warnung mit Symbol und Text, nie mitten im Satz.
- **US-28 teilen:** Verlauf und Muskeln / Gelenke, Profil und Zonen.

**Nicht umsetzungsreif**
- **US-01:** Unklar, woraus sich die Intensität einer Krafteinheit oder gemischten Einheit ergibt.
- **US-16:** Offen ist, was „Dauer“ bei einer einzelnen Übung bedeutet.
- **US-22:** Ohne Antwort auf Frage 7 weiß niemand, welche Knöpfe die Uhr braucht.
- **US-26:** Der Zeitraum für künftige Wochen fehlt (Frage 4).
- **US-27:** Ohne Schwelle und Verhalten bei wenig Daten ist die Warnung nicht darstellbar (Frage 3).
- **US-28:** Offen ist, welche Größe der Verlauf zeigt und wie Pace-, Watt- oder Gefühlsziele ohne Bezugswert Zonen ergeben.

### `stakeholder-felix`
**Urteil:** Wie geil, vier Abläufe zum Durchklicken! Aber spontan ist da noch gar nix: Ich plane brav oder ich existiere nicht.

**Änderungen**
- **Neu, US-29 „Jetzt loslegen“ (Muss, S02/S12):** Vorlage wählen, heute starten, ohne Terminformular. Mein Vorschlag: höchstens drei Antipper (A-07, A-24).
- **US-02:** Vom angetippten Tag aus reicht die Sportart zum Speichern; das Zielfeld darf leer bleiben (A-32).
- **US-24:** Auch Ungeplantes lässt sich neu anlegen, nachtragen und zählt in der Last (A-12, A-67).
- **US-21:** „Wie geplant“ übernimmt Ist-Werte mit einem Antipper (neue Idee).
- **US-15 teilen:** Vorlage und Kurzfassung, beide **Muss**. Ablauf 2 braucht Kürzen!
- **US-03:** Einen einzelnen Serientermin verschieben, ohne die ganze Serie mitzuziehen. Am Zieltag bleibt die vorhandene Einheit (A-03).
- **US-06:** Wettkampf auch ohne Phasen anlegen. Ich melde mich am Vorabend an.
- **US-18/S12:** Variante auch mitten im Training tauschen (A-26).
- **Neue Idee, nicht einplanen ohne Auftraggeber:** Zufalls-Workout.

**Fragen an den Auftraggeber**
- Wo ist Skitouren? Wie plane ich Bouldern oder Fußball (A-05, A-35)?
- Darf ich ohne Dauer und Distanz loslaufen? A-66 sagt bisher nein.

**Nicht umsetzungsreif**
- **US-02:** Sportarten außerhalb der sechs haben keinen Platz.
- **US-15:** Offen ist, ob ich beim Kürzen eine Zieldauer wähle oder selbst streiche.
- **US-22:** Unklar, was die Uhr außer Anzeigen kann (Frage 7).
- **US-23:** Ohne nächste gleichartige Einheit fehlt das Ende (Frage 11).
- **US-25:** Klimmzüge ohne Gewicht zählen nirgends eindeutig (Frage 5).
- **US-26:** Welche sieben Tage, bitte (Frage 4)?
- **US-27:** Ohne Schwelle keine Warnung (Frage 3).

### `stakeholder-jana`
Ich habe das kurz strukturiert. Die vier Abläufe tragen, aber Plan B (Kürzen) steht nur auf „Soll“.

**Änderungen, nach Priorität**

1. **US-15 teilen:** „Kürzen“ wird Muss (Ablauf 2), auch aus S02/S03 erreichbar, mit Dauer vorher/nachher. „Vorlagen“ bleibt Soll, ergänzt um „Termin aus Vorlage anlegen“.
2. **US-09:** Bei reiner Distanz (A-66) die Gesamtdauer als „unvollständig“ kennzeichnen.
3. **US-26:** Vorschau auch beim Kürzen (Ablauf 2).
4. **US-25:** Zeitraum „von–bis“ anzeigen. Mein Dienstplan kennt keinen Montag.
5. **US-01/S02:** Tag, Woche, Monat auch mobil. Zwei Einheiten samt Sportart sind in jeder Ansicht erkennbar.
6. **US-04:** Schlaf über Mitternacht erscheint zusammenhängend (Nachtdienst).

**Fragen (Lücken)**

1. Überschneidungen: erlaubt, markiert oder verhindert?
2. Serie: nur diesen Termin ändern oder alle?
3. Ändert sich die Vorlage mit der Einheit?
4. Vergleicht US-24 mit Original oder Kurzfassung?
5. Ganze Tage oder Wochen kopieren und verschieben: gewünscht? Das steht so nicht in den Anforderungen.

**Nicht umsetzungsreif**

- **US-03:** Überschneidung und Serienänderung sind ungeklärt.
- **US-09:** Offen ist, woher die Dauer eines Satzes mit Wiederholungen kommt.
- **US-15:** Das Verhältnis zwischen Original, Kurzfassung und Vorlage fehlt.
- **US-26:** Der betrachtete 7-Tage-Zeitraum ist offen (Frage 4 im Entwurf).
- **US-27:** Ohne Schwelle und Regel für fehlende Daten ist die Warnung nicht prüfbar.
- **US-11:** Die Gefühlsskala fehlt.
