# Termin 4: Ergebnis

> Simuliertes Meeting. Wissensabgleich, nichts davon ist final oder eine Anforderung. Alle Beiträge: [protokoll.md](protokoll.md).

## Kurzfassung
Ziel erreicht in Teilen: Der Wortlaut ist abgeglichen, bei Sonderfällen lesen wir Verschiedenes.
Größte Baustellen: Dauer, 7-Tage-Fenster, Plan gegen Ist, Koppeleinheit.
Arbeitsstände und Empfehlungen aus Termin 2 sind keine Anforderungen.
Nichts wurde entschieden oder priorisiert, neue O-IDs gibt es nicht.
Die Timebox ist um, wie eine Satzpause.

## Gemeinsamer Stand
- **Rahmen:** Ein Nutzer, der Auftraggeber (A-11). Die App plant, protokolliert und vergleicht (A-12). Planungsphase (R-01, R-04).
- **Sportarten:** Kraft, Laufen, Rennrad, Mobility/Dehnen (A-34), Schwimmen (A-60), Yoga/Yin (A-61).
- **Einheit:** Designer mit Ebenen (A-07, A-08), je Trainingsart eigene Felder (A-52). Pausen sind planbar (A-09, A-20) und erscheinen als Fläche (A-13).
- **Zeiten:** Gesamtdauer und reine Trainingszeit (A-21). Eigens geplantes Gehen zählt als Trainingszeit (A-57, ändert A-43). Fehlende Dauer wird verlangt (A-48).
- **Unterbrechen:** an derselben Stelle (A-23), bis zur nächsten Einheit derselben Art (A-47).
- **Woche:** Wochenlast und Warnung zählen die letzten 7 Tage (A-38). Je Sportart eine Zeile (A-53).
- **Vorschau und Warnung:** Vorschau beim Planen oder Verschieben, Warnung erst nach Trainiertem (A-46), je Sportart (A-58), gegen den Schnitt mehrerer Wochen (A-45), ohne Blockade (A-31).
- **1RM:** gestrichen (A-33, A-36).
- **Katalog:** Listen bestätigt (A-41), Quellen und Einträge nicht einzeln geprüft.

## Unterschiedliche Lesarten
| Thema | Lesarten |
|---|---|
| Dauer (A-17, A-48) | Reicht Distanz allein? Braucht ein Kraftsatz eine Dauer? |
| Wochenstunden (A-21, A-53) | Gesamtdauer oder Trainingszeit |
| 7 Tage (A-38) | Kalendertage oder 168 Stunden |
| Vorschaufenster (A-46) | bis heute oder bis zum neuen Termin |
| Plan (A-12, A-24) | ursprünglich oder geändert |
| Hauptteil (A-25, A-49) | Blocktyp oder freie Markierung |
| Nicht abgehakt (A-22) | nur Plan oder trotzdem mit Ist-Zeit |

## Parkplatz
Die Zuordnung ist mein Vorschlag. „Weitertragen“ heißt Frage schärfen, nicht beantworten.

| Offene Frage | Trägt weiter |
|---|---|
| Dauer, Distanz, Wochenstunden (A-17, A-21, A-48, A-53) | `requirements-engineer` |
| Grenzen des 7-Tage-Fensters, Vorschaufenster (A-38, A-46) | `senior-tester` |
| Vergleichswochen, Maß, Start ohne Vergleich (A-45, A-58) | `product-owner` |
| Teilweise absolvierte Einheit: Zählt sie, an welchem Tag? (A-12, A-23) | `senior-entwickler` |
| Frist ohne nächste Einheit oder nach Verschieben (A-47) | `senior-entwickler` |
| Koppeleinheit: Art und Wochenzeile (A-47, A-53, A-62) | `software-architekt` |
| Sätze ohne Gewicht (A-53) | `requirements-engineer` |
| Ist-Werte: wer, wann, was mindestens, was bei Lücken? (A-12) | `nutzer-anwalt` |
| Serie ziehen (A-16); Aufgaben von Handy und Uhr (A-15) | `ui-ux-entwickler` |
| Eigene und ausgeschlossene Übungen, Suche ohne Treffer (A-19, A-26 bis A-28, A-39) | `senior-tester` |
| Warnhinweise: in `docs/katalog/` keine gefunden; Freigabe (A-28, A-42) | `product-owner` |
| Verpflegung: V-35 gegen A-64 | `product-owner` |
| Aus Termin 3: Zonenmodell, Gefühlsskala, veraltete Bezugswerte, Trittfrequenz, Seitenwechsel, Bildphasen (A-17, A-18, A-51, A-55) | `requirements-engineer` |
| Vorschlag Gegenprobe: eine Beispielwoche, von allen einzeln durchgerechnet | `advocatus-diaboli` |

## Fragen, die später an den Auftraggeber gehen könnten
1. Planst du Läufe nach Strecke oder nach Zeit (A-17, A-48)?
2. Wann trägst du Ist-Werte ein, und was willst du daran ablesen (A-12)?
3. Zählt Abgebrochenes, und an welchem Tag (A-23, A-38)?
4. Über wie viele Wochen wird verglichen (A-45)?
5. Was meint „Hauptteil“ beim Kürzen (A-25, A-49)?
6. Wie zählt eine Koppeleinheit (A-53, A-62)?
7. Was umfasste deine Katalogbestätigung, und wie willst du Warnsätze prüfen (A-41, A-42)?

## Korrekturen an Vorträgen
- **TOP 5, Wochenfenster:** Für die Wochenlast ist es mit A-38 beantwortet. Dass das auch für die Wochenübersicht (A-53) gilt, ist unsere Lesart. Offen bleibt das Vorschaufenster.
- **TOP 5, Koppeleinheit:** In den Anforderungen steht nichts zur Zählung. In Termin 2 (TOP 5) gibt es aber den Vorschlag, sie in beiden Sportarten zu zählen.
- **TOP 7, eigene Übungen:** Arbeitsstand aus Termin 2: „noch nicht bewertet“; ausgeschlossene Übungen werden nicht still ersetzt.
- **TOP 7, Graustufen:** auch in Termin 2 vorgeschlagen, nicht nur in Kickoff und Termin 3.
- **Rückfragen, Katalogtexte:** `kraft-langhantel.md` und `rennrad-technik.md` nennen sich weiter unten noch Vorschlag. Die Kopfzeile erklärt nur die Notizen am Ende als Stand vor der Bestätigung; diese Sätze stehen am Anfang und in der Mitte. Vermutlich Textreste, bleibt als Hinweis geparkt (R-02).
