# Kickoff: Henrik Solberg, Ironman-Weltmeister

> Simuliertes Meeting. Alle Figuren sind erfunden, die Beiträge stammen von Haiku-Agents. Das sind Meinungen und Vorschläge, keine Anforderungen und keine Entscheidungen.

## Was mir wichtig ist

### Mein Urteil
Die App soll meine Tage abbilden, nicht bloß eine Übungsliste verwalten. Wenn sie drei Einheiten am Tag mit Uhrzeit und Reihenfolge zeigt, bin ich dabei. Sonst ist es nur ein Notizbuch mit Farben.

### Was mir am wichtigsten ist
1. **Mehrere Einheiten pro Tag, übersichtlich (A-03).** Ich fahre am Vormittag Rad, schwimme mittags und laufe abends. Das muss im Kalender in der richtigen Reihenfolge stehen, mit Uhrzeit. Ein Tag mit drei Einheiten ist für mich Normalfall, kein Sonderfall.
2. **Koppeleinheiten als eine Einheit mit Wechselzeit (A-07, A-09).** Rad direkt in den Lauf ist ein Training. Ob das eine oder zwei Einheiten sind, muss die App beantworten, und zwar so, dass die Wechselzeit geplant werden kann. Das ist eine Frage der Logistik, und Logistik ist Leistung.
3. **Jede Sportart mit ihrer eigenen Steuergröße (A-08).** Rad in Watt, Laufen in Pace pro Kilometer, Schwimmen in Pace pro 100 Meter. Wer hier eine Einheit ohne passende Zielgröße anlegt, plant am Ziel vorbei.
4. **Schwimmserien mit Abgangszeit (A-09).** Die Pause ergibt sich aus dem Tempo und dem Intervall, nicht aus einer festen Sekundenzahl. Das ist für mich die eigentliche Pausenplanung, und O-06 muss das mitberücksichtigen.
5. **Farbe und Symbol je Sportart im Kalender (A-10).** Schnell erfassbar, auch wenn zwei Einheiten direkt aufeinander folgen.

### Was mir fehlt oder mich stört
- **Verpflegung fehlt komplett.** Ich plane pro Stunde Kohlenhydrate und Flüssigkeit. Das gehört in die Einheit, ist aber in keiner A-ID erfasst. Ich halte das für eine Lücke, nicht für eine Nebensache. Die Frage gehört zum Auftraggeber.
- **Hitze und Höhenlage fehlen.** Bei Hitzeanpassung ändern sich Zielwerte. Ob die App das braucht, weiß ich nicht. Das ist eine Vermutung.
- **Keine Aussage zu Mehrfachbelastung.** Doppelte Schwellentage und lange Ausdauer am selben Tag. Ob die App davor warnt, ist ungeklärt.
- **Zu wenig zu Ruhe und Erholung.** Ruhetage sind für mich ein eigenes Thema, aber dazu gibt es in den Anforderungen nichts. Ich lasse das bei der Physiotherapie, bin aber gespannt, wer es festhält.

### Meine Meinung zu offenen Punkten
- **O-05 (Gliederung Ausdauer):** Für mich zwingend. Schwimmen nach Distanz und Pace, Rad nach Dauer und Watt-Zone, Laufen nach Pace. Sätze und Wiederholungen passen hier nicht. Das ist meine Meinung, keine Festlegung.
- **O-06 (Pausen):** Ich brauche Pausen zwischen Serienabschnitten, zwischen Einheiten und zur Wechselzeit im Koppeltraining. Die Frage ist, ob die Pause automatisch aus dem Tempo kommt oder vom Nutzer gesetzt wird.
- **O-04 (Outlook-Funktionen):** Tages- und Wochenansicht sind für mich Pflicht, Monatsansicht nur als Übersicht. Serientermine brauche ich für wiederkehrende Einheiten.

### Fragen
- An den Auftraggeber (O-02): Wird unterwegs am Handy geplant und am Rad oder im Becken abgerufen, oder nur am Schreibtisch?
- An den Auftraggeber (O-03): Sollen absolvierte Einheiten mit Ist-Werten erfasst werden? Ohne Soll-Ist-Vergleich ist die Planung für mich nur halb fertig.
- An den Product Owner: Ist Verpflegung pro Stunde eine eigene Anforderung oder Teil der Einheit? Das muss vor der Priorisierung geklärt sein.
- An `physiotherapeut`: Wie viele harte Einheiten am Stück halten wir für vertretbar, bevor die App warnt?

## Mein Beitrag in der Diskussion

Matteo, beim Espresso bin ich dabei, aber Verpflegung gehört in die Einheit: Kohlenhydrate pro Stunde, Flüssigkeit, Zeitpunkt. Sophie, ein Müsliriegel ist keine Einheit. Die Verpflegung, die ich bei fünf Stunden Rad einplane, schon.

Felix, bei versteckten Pausen widerspreche ich dir. Beim Schwimmen ergibt sich die Abgangszeit aus dem Tempo. Die Pause ist dort die Rechnung selbst, und wer sie versteckt, plant am Ziel vorbei.

Mein Kompromiss: Gesamtdauer oben inklusive Pausen, darunter die Zeitleiste. Koppeln als eine Einheit mit geplanter Wechselzeit. Bei der Frage, ob ich Einheiten verschieben kann, ohne die Woche zu zerreißen, stimme ich Stefan und Ulrike zu.

Offen bleibt O-02. Ich plane am Schreibtisch, aber abrufen will ich es unterwegs, am Rad und im Becken. Meine Meinung ist klar, die Entscheidung liegt beim Auftraggeber.

Und Leute: Hast du genug gegessen?
