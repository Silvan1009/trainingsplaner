# Termin 3: Ausdauer und Beweglichkeit

> Simuliertes Meeting. Vorschläge, keine Anforderungen. Fachbeiträge: Haiku, Anforderungsmanagement und Ergebnis: Sonnet. Einzelbeiträge in [beitraege/](beitraege/).

## Befund

Der Eindruck stimmt **teilweise**, vor allem bei Begriffen und Auswertung. Er trifft Mobility stärker als Ausdauer.

- **Trägt bereits:** Kalender (A-02, A-03, A-14), Ausdauer mit Abschnitten, Intervallen und Zielen (A-17), Erholung (A-43), Trainingsarten (A-34).
- **Kraftsprache:** A-08 nennt Set, Wiederholungen und Gewicht. Die Liste ist aber offen („...“) und enthält „Intensität“.
- **Fehlt bei Mobility:** Haltedauer und Seite stehen in keiner Anforderung, der Seitenwechsel fehlt in A-20.
- **Wochenlast:** A-44 nennt Ausdauer in Stunden und Kraft in Sätzen, Mobility gar nicht.
- **Grafik:** A-39 hat Zeitleiste und Verlaufsdiagramme, nennt aber weder Intensitätsprofil noch Gelenke.

Ein Neubau ist nicht nötig (`product-owner`, `scrum-master`). Alles Folgende ist Vorschlag, nichts ist entschieden.

## Entscheidungsfragen an den Auftraggeber

**F-13: Soll sich jede Trainingsart so planen lassen, wie du sie wirklich machst?**
Beispiel: Rad „3 × (10 × 30 s hart, 15 s locker)“, Dehnen „links 45 s, rechts 45 s“.
- Optionen: (a) verschachtelte Intervalle, Haltedauer, Seite, Halten oder Bewegen, Tempo; Gewicht nur, wo es eines gibt; (b) nur Haltedauer und Seite ergänzen; (c) so lassen.
- **Empfehlung:** (a), wobei jede Trainingsart nur ihre eigenen Felder zeigt (`stakeholder-felix`).
- IDs: A-08, A-17

**F-14: Was willst du in der Wochenübersicht sehen?**
Beispiel: „Kraft 40 Sätze, Lauf 3 h / 30 km, Rad 5 h / 130 km, Mobility 60 min“ (erfundene Beispielwerte).
- Optionen: (a) je Sportart eine Zeile, Lauf und Rad mit Kilometern, Mobility in Minuten; (b) nur Mobility-Minuten ergänzen; (c) so lassen.
- **Empfehlung:** (a). `mobility-trainer` weist darauf hin, dass Minuten allein wenig über den Umfang sagen.
- IDs: A-44, A-46

**F-15: Sollen Ausdauer und Mobility eigene Grafiken bekommen?**
Beispiel: Beim Intervalltraining ein Höhenprofil (breit = lang, hoch = anstrengend), beim Dehnen die bewegten Gelenke.
- Optionen: (a) Intensitätsprofil je Einheit, Zonenverteilung je Woche und Gelenkansicht; (b) nur das Profil; (c) so lassen.
- **Empfehlung:** (a), zusätzlich zur Muskelansicht (`ux-designerin`).
- IDs: A-10, A-39, A-50

**F-16: Willst du eigene Bezugswerte hinterlegen?**
Beispiel: „Zone 2“ zeigt dann deinen persönlichen Watt- oder Tempobereich.
- Optionen: (a) freiwillig je Sportart, mit Messdatum, ohne Wert gilt „Gefühl“; (b) verpflichtend für Watt, Tempo und Zonen; (c) keine.
- **Empfehlung:** (a) (`rad-coach`, `gute-seele`). Die App schätzt dabei nichts.
- IDs: A-17, A-51, neu (A-52)

**F-17: Soll eine Erholung sagen, was du darin tust?**
Beispiel: „400 m traben“ statt nur „Pause“, beim Rad „locker treten mit Zielwert“.
- Optionen: (a) Art (Stehen, Gehen, Traben, Rollen), Ziel freiwillig; (b) nur die Art; (c) nur die Dauer.
- **Empfehlung:** (a). Beim Seitenwechsel reicht ein kurzer Übergang mit freier Dauer.
- IDs: A-09, A-13, A-20

**F-18: Läufst du auch im Wechsel mit geplantem Gehen, und soll das Gehen dann als Training zählen?**
Beispiel: 8 × (1 min laufen, 2 min gehen) sind heute 8 Minuten Trainingszeit, sonst wären es 24.
- Optionen: (a) bleibt Erholung wie entschieden; (b) geplante Gehabschnitte zählen, andere Erholung nicht.
- **Empfehlung:** Wenn du so trainierst, (b), sonst (a). `product-owner` hält A-43 für entschieden; eine Änderung kannst nur du beschließen.
- IDs: A-21, A-43

**F-19: Wovor soll die App warnen?**
Beispiel: Du läufst deutlich mehr, machst aber weniger Kraft.
- Optionen: (a) je Sportart; (b) nur gesamt; (c) Warnung je Sportart, dazu in der Vorschau alle Sportarten nebeneinander.
- **Empfehlung:** (c). Eine gemeinsame Belastungszahl ist damit nicht gemeint.
- IDs: A-31, A-44, A-45, A-46

**F-20: Was trainierst du wie oft, und gehört noch etwas dazu?**
Beispiel: Pilates, Schwimmen, Atemübungen, Yoga-Flows oder Yin.
- Optionen: je Punkt (a) jetzt aufnehmen, (b) später, (c) gar nicht. Flows und Yin: eigene Einheitsart oder Teil von Mobility und Dehnen.
- **Empfehlung:** Nur aufnehmen, was du tatsächlich machst. Flows und Yin zunächst unter Mobility und Dehnen.
- IDs: A-05, A-34, A-35

**F-21: Brauchst du eines dieser Extras?**
Beispiel: Rad direkt in den Lauf (Koppeln), Wettkampftermin mit Vorbereitungsphasen, Essen auf langen Touren, Trainingslager und Reisetage im Kalender, offene Gruppenfahrt ohne feste Intervalle.
- Optionen: je Punkt jetzt, später oder gar nicht.
- **Empfehlung:** Später, außer du nutzt etwas davon regelmäßig (`product-owner`, `gute-seele`). `ironman-weltmeister` will Koppeln mindestens als offenen Punkt.
- IDs: A-02, A-14, A-17; neue IDs

**F-22: Was soll beim Kürzen von Mobility oder Yoga erhalten bleiben?**
Beispiel: Aus 40 werden 20 Minuten.
- Optionen: (a) beide Seiten und der ruhige Ausklang bleiben, zuerst fallen Zusätze weg, dann Wiederholungen; (b) nur der markierte Hauptteil bleibt, wie bisher.
- **Empfehlung:** (a) als Ergänzung zum Hauptteil (`mobility-trainer`, `yoga-lehrerin`).
- IDs: A-24, A-49

## Vorschläge ohne Rückfrage-Bedarf

Diese Punkte füllen bestehende Anforderungen aus und dienen als Arbeitsmaterial. Sie ändern `docs/anforderungen.md` nicht.

- Ist-Werte je Abschnitt und Intervall erfassen, nicht nur als Schnitt (A-12; `marathonlaeuferin`, `rad-coach`).
- Einlaufen und Auslaufen als Abschnitte mit Dauer oder Distanz führen (A-17).
- Einlaufen als Warm-up und Auslaufen als Cool-down behandeln, Name je Sportart (A-17, A-25; `product-owner`, `ux-designerin`).
- Glossar um Pace, Zone, Watt, FTP, Intervall, Gehabschnitt, Haltedauer, Flow und Übergang ergänzen (A-29).
- Suche versteht auch „Grundlage“ oder „Sweetspot“ (A-27; `radprofi`).
- Auf der Uhr zuerst: was jetzt, wie lange noch, auch ohne Ton erkennbar (A-15; `ux-designerin`).
- Intensitätsprofile auch ohne Farbe lesbar (`ux-designerin`, abhängig von F-15).
- Mehrere Einheiten eines Tages klar getrennt zeigen (A-03; `radprofi`).

## Streitpunkte

| Thema | Positionen | Stand |
|---|---|---|
| Gehen | `cardio-anfaenger`: Training. A-43: Erholung. `gute-seele`: geplante Gehabschnitte zählen | offen, F-18 |
| Standardziel | `cardio-anfaenger`: Gefühl. `radprofi`, `ironman-weltmeister`: Watt bzw. Werte mit Bezug | Vorschlag: je Sportart voreinstellen (`stakeholder-felix`, `stakeholder-jana`) |
| Trittfrequenz | `rad-coach`, `stakeholder-jana`, `scrum-master`: als Ziel möglich. `hobby-rennradfahrer`: nur Information | offen |
| Warnung | `marathonlaeuferin`: je Sportart. `radprofi`, `junior-consultant`: Gesamtbelastung nicht übersehen | offen, F-19 |
| Seitenwechsel | `mobility-trainer`: Übergang, schlägt zugleich einen eigenen Pausentyp vor. `yoga-lehrerin`: Übergänge im Flow sind keine Pausen | Einordnung klären |
| Gesundheitshinweis | `cardio-anfaenger` wünscht ihn | A-40 schließt ihn aus, keine Frage an den Auftraggeber |

Geklärt im Meeting: `ironman-weltmeister` hat den Widerspruch zwischen A-17 und A-43 zurückgezogen. `yoga-lehrerin` hält neue Blocktypen nicht mehr für nötig.

## Fachlich noch zu prüfen

- **Zonenmodell:** Welches gilt je Sportart? Grobe gemeinsame Stufen sind laut `rad-coach` möglich, eine exakte Umrechnung nicht.
- **Bezugswerte:** Woran erkennt man, dass sie veraltet sind, und wer setzt sie neu? (`gute-seele`, `radprofi`; unbeantwortet)
- **Gefühlsskala (A-51):** noch nicht ausgearbeitet. Zu prüfen ist auch eine Tempo-Obergrenze für „locker“ (`marathonlaeuferin`).
- **Steigerungswarnung (A-45):** Zahl der Vergleichswochen und Maß je Sportart.
- **Bilder (A-18):** Darstellung von Haltungen und Kreisbewegungen (`mobility-trainer`, `yoga-lehrerin`, `pilates-mutti`).
- **Katalog:** Lauf-ABC und Lauf-Kraft (`marathonlaeuferin`); Rumpf und Nacken mit den Kraft-Agents prüfen (`hobby-rennradfahrer`).
- **Warnhinweise zu Schwangerschaft und Rückbildung:** nur falls für den Katalog relevant; Prüfung durch `physiotherapeut` oder Hebamme (`pilates-mutti`).
- **Agent-Profile:** `ironman-weltmeister` (A-07, A-09) und `pilates-mutti` (A-04, A-05) melden falsche Verweise in ihren Profilen.
