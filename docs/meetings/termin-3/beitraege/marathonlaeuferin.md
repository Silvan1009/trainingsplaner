# Termin 3: marathonlaeuferin

> Simuliertes Meeting. Meinung, keine Anforderung.

**Urteil:** Das Gerüst passt für Ausdauer besser, als der Auftraggeber vermutet. Gelaufen wird aber in Strecke, Tempo und Untergrund gedacht, und das steht in den IDs kaum drin. Der Marathon beginnt bei Kilometer 30, und die App kennt bisher nur Satz und Gewicht.

**Passt schon:** A-17 (Einlaufen, Intervall, Auslaufen mit Ziel), A-43 (Gehen und Traben als Erholung), A-21 (Gesamtdauer und Trainingszeit), A-23 und A-47 (Fortsetzen).

**Passt nicht oder zu eng:**
1. **A-08:** „Set“, „Superset“ und „Gewicht“ treffen auf 5 × 2000 m mit 400 m Trabpause nicht. Vorschlag: Ebene „Intervall“ mit Wiederholungen und Distanz oder Dauer, Gewicht nur bei Kraft.
2. **A-09/A-13/A-20:** Pausen haben eine Art. Gehpause, Trabpause und Stehpause wirken unterschiedlich. Vorschlag: „Eine Pause hat eine Art (Gehen, Traben, Stehen) sowie Strecke oder Zeit.“
3. **A-44:** Ausdauer nur in Stunden zu zählen, ist zu wenig. Vorschlag: „Ausdauer in Stunden und Kilometern, Höhenmeter optional.“
4. **A-31/A-45:** Die Steigerungswarnung gilt pro Sportart. Ein Kraftsprung sagt nichts über den Lauf. Vorschlag: „Die Steigerungswarnung wird je Sportart getrennt berechnet.“
5. **A-39:** Die Körperansicht zeigt nur Muskeln. Bei Ausdauer fehlt der Belastungsverlauf über Zonen. Vorschlag: „Bei Ausdauer zeigt die Grafik Zonen- und Belastungsverlauf.“
6. **A-27:** „Körperfigur“ und „Gerät“ reichen nicht. Vorschlag: zusätzlich Sportart, Untergrund, Intensität, Höhenmeter.
7. **A-25/A-07:** Einlaufen ist das Warm-up. Vorschlag: klären, ob beides derselben Blocktyp ist.
8. **A-03:** Morgen- und Abendlauf sind getrennt, die Tagessumme fehlt. Vorschlag: „Tagessumme je Sportart über den Einheiten.“
9. **A-34/A-35:** Lauf-ABC und Lauf-Kraft (Rumpf, Fußkraft) sind weder Mobility noch Dehnen. Vorschlag: im Lauf-Katalog ausdrücklich nennen.

**Was ganz fehlt:**
- **Gesamtdistanz** inklusive Einlaufen und Auslaufen, neben der Dauer (Erweiterung von A-21).
- **Einheitstypen unterscheidbar** wie Dauerlauf, Long Run, Tempodauerlauf, Fahrtspiel. A-10 verlangt Grafik, aber nicht, dass der Typ im Kalender auf den ersten Blick erkennbar ist.
- **Automatische Pace** aus Distanz und Dauer.
- **Ist-Werte Ausdauer:** Distanz, Pace, Zone, Höhenmeter (Erweiterung von A-12).
- **Zielwettkampf mit Tapering-Phase** als planbare Zeitspanne. Das ist ein Vorschlag, kein Muss.

**Fragen:** An den Auftraggeber: Soll der Wochenumfang in Kilometern Pflicht sein? An die Product Owner: Gehört der Zielwettkampf in den Umfang?

## Runde 3

**Urteil:** Einlaufen zählt mit, auch in den Wochenkilometern.

**Was mir wichtig ist**
- **A-08:** 5 × 2000 m mit 400 m Trabpause, letzte Wiederholung schneller. Ohne Abweichung je Wiederholung ist das nicht planbar.
- **A-20:** Trab-, Geh- und Stehpause wirken verschieden. Die Art gehört zur Pause, nicht in ein Freitextfeld.
- **A-43 (meine Vermutung):** Eine Gehpause im Geh-Lauf zählt nicht als Trainingszeit, aber in die Gesamtdauer (A-21). Entscheiden muss das der Auftraggeber.
- **A-12:** Ist-Pace je Abschnitt, nicht ein Schnitt über alles.

**Was mich stört:** „Locker“ ist bei mir schnell. Eine Gefühlsskala (A-51) mit optionaler Pace-Obergrenze hilft da mehr als das Wort. Die Gesamtlast addiert Lauf und Rad, die Warnung bleibt je Sportart.

**Frage an `product-owner`:** Gelten Einlauf und Auslauf im Lauf immer als Abschnitt mit Dauer oder Distanz, damit sie in die Summe eingehen?
