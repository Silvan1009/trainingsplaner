# Kickoff: Ergebnis

> Simuliertes Meeting. Alle Figuren sind erfunden, die Beiträge stammen von Haiku-Agents. Das sind Meinungen und Vorschläge, keine Anforderungen und keine Entscheidungen.

## Korrekturen nach Prüfung

Nachträglich von Claude geprüft (nur Stichproben). Diese Hinweise gehen dem Text darunter vor.

- **Felix Adler widerspricht sich nicht.** In der Diskussion wollte er Pausen nur auf Wunsch zeigen. In seiner späteren Zusammenstellung gibt er das für die Gesamtdauer auf. Konflikt 2, Risiko 11 und Nächster Schritt 4 sind damit überholt. Offen bleibt nur, was standardmäßig sichtbar ist (O-06).

## Kurzfassung

Das Kickoff hat klare Grundlinien ergeben, aber noch keine Entscheidungen. Nichts ist implementiert (R-01), und die Anforderungen in `docs/anforderungen.md` bleiben unverändert. Gemeinsamer Nenner: Ein Kalender, in dem Trainings als Termine stehen (A-02, A-03). Eine Einheit zeigt oben die Gesamtdauer inklusive Pausen und darunter eine Zeitleiste (A-09, A-10). Unterbrechen startet nicht neu (A-07). Warnzeichen stehen als ein Satz an der Übung (A-04). Begriffe sind vor der Oberfläche definiert (A-08).

Offen sind vor allem drei Punkte: Wer plant und sieht den Kalender (O-01), ob Pausen standardmäßig sichtbar sind (O-06) und ob Ruhe ein eigener Termintyp ist (neue Anforderung, A-02 spricht nur von Trainings). Dazu kommen die Gesundheitsabfrage und die Verpflegung, die in keiner ID steht.

Schön, aber nicht jetzt: Die Vorschläge unten sind eine Sammlung, keine Zusage. Die Muss-Liste darf nicht wachsen, bevor der Auftraggeber die offenen Punkte beantwortet hat.

## Gemeinsamer Nenner (mit A-IDs)

- **A-01, Ablauf statt Liste:** Ein Tag mit festen Uhrzeiten soll den Plan tragen (Bennet Quast, longevity-freak). Der Einstieg muss unten beginnen, zum Beispiel mit Gehen oder Übungen am Stuhl (Ralf Kowalski, ig-metall-vater).
- **A-02, Kalender:** Ruhetag, Schlaf und Ausklang als eigene Termintypen ohne Haken und ohne Streak (Felix Adler, Mira Sonnleitner, Ulrike Stamm, Jonas Brandt, Tobias Reuter). Verschieben zeigt sofort die Wirkung auf die Restwoche, also Belastung und Abstand (Stefan Vogt, Ulrike Stamm, Henrik Solberg, Jana Petersen). Ein Hinweis: Die Ruhetag-Anforderung steht noch nicht in A-02 und wird erst nach Bestätigung eine neue Anforderung (Katharina Roth, product-owner).
- **A-03, mehrere Einheiten am Tag:** Reihenfolge und Abstand sichtbar (Nadine Pohl, kraft-coach; Henrik Solberg). Morgen- und Abendlauf getrennt, Summe darüber (Lena Okafor, marathonlaeuferin).
- **A-04, Katalog und Ausschlüsse:** Ausschlüsse und Varianten tragen ihre Herkunft am Eintrag. Varianten sind direkt tauschbar und in der Auswertung getrennt (Tobias Reuter, Marco Keller, Jonas Brandt). Suche in Umgangssprache, nach Körperfigur, Gerät und Dauer (Aylin Demir, Petra Lindner, Deniz Aydin). Warnzeichen als ein Satz an der Übung (Jonas Brandt, Tobias Reuter, Vivien Castell, Ralf Kowalski, Deniz Aydin).
- **A-05, Breite des Katalogs:** Kraft, Ausdauer, Mobility, Pilates und Geh-Lauf-Vorlagen gehören rein (Claudia Weidenfeld, Kevin Lorenz). Auch Übungen ohne Gerät und ohne Platz sind vollwertig (Petra Lindner, Deniz Aydin).
- **A-06, Bilder:** Mindestens Start-, Mittel- und Endposition, Zielmuskel markiert, einheitlicher Stil, Menschen, die nicht wie Idealkörper aussehen (Vivien Castell, Jonas Brandt, Deniz Aydin, Ralf Kowalski, Mira Sonnleitner). Die Anzahl der Phasen ist O-07.
- **A-07, Designer:** Ziel der Einheit in einem Satz (Ulrike Stamm). Vorlagen speicherbar und in Dauer und Intensität anpassbar, mit Kurzfassung, deren Kern bleibt (Stefan Vogt, Ulrike Stamm, Aylin Demir, Felix Adler). Fortsetzen an der Stelle der Unterbrechung (Petra Lindner, Vivien Castell, Matteo Ferrand, Jana Petersen).
- **A-08, Gliederung und Begriffe:** Glossar mit Satz, Superset, Zirkel und Block als Pflichtpunkt vor der Oberfläche (Nadine Pohl, Bernd Hoffmann, Katharina Roth). Erklärsatz auf Antippen, nicht dauerhaft auf dem Bildschirm (Vivien Castell, Aylin Demir, Ralf Kowalski). Ausdauer nicht in Sätzen, sondern nach Dauer, Distanz, Pace oder Zone und Intervall (Lena Okafor, Matteo Ferrand, Henrik Solberg, Ulrike Stamm, Kevin Lorenz).
- **A-09, Pausen:** Gesamtdauer inklusive Pausen oben (Dominik Falk, scrum-master; Svenja Harms, Petra Lindner, Stefan Vogt, Bennet Quast, Matteo Ferrand, Lena Okafor, Henrik Solberg, Bernd Hoffmann). Pausen als helle Fläche neben der Übung, gleich breit (Vivien Castell, Ralf Kowalski). Pausen als eigene Größe mit Strecke, Zeit und Art (Lena Okafor).
- **A-10, Grafik:** Zeitleiste der Einheit (Vivien Castell, Ralf Kowalski). Farbe trägt nie allein etwas, Form und Schrift kommen dazu (Vivien Castell). Wochenbelastung und Wochenstunden sichtbar (Matteo Ferrand, Stefan Vogt, Jana Petersen). "Sehr grafisch" braucht ein prüfbares Kriterium (Ulrike Stamm, Vivien Castell; Zahlen legen Fachleute fest).

## Vorschläge

Alle Vorschläge sind neu, keine Anforderung. Die Empfehlung ist meine Einschätzung, nicht die Entscheidung des Auftraggebers.

| ID | Vorschlag | Von wem | Bezug | Empfehlung |
|---|---|---|---|---|
| V-01 | Gesamtdauer und Gesamtdistanz einer Einheit oben, inklusive Pausen und Ein- und Auslaufen | Dominik Falk, Svenja Harms, Stefan Vogt, Lena Okafor, Petra Lindner | A-09, A-10, O-06 | Muss |
| V-02 | Zeitleiste der Einheit: Balken für Übung, helle Fläche für Pause, gleiche Breite, erkennbar an Form und Schrift | Vivien Castell, Ralf Kowalski | A-09, A-10 | Muss |
| V-03 | Unterbrochene Einheit setzt an der letzten Stelle fort, Unterbrechen startet nicht neu, mit großem Fortsetzen-Knopf | Petra Lindner, Vivien Castell, Matteo Ferrand | A-07, A-09 | Muss (Plan B offen, siehe Fragen) |
| V-04 | Ruhetag als eigener Termintyp, ohne Haken und ohne Streak | Felix Adler, Mira Sonnleitner, Ulrike Stamm, Jonas Brandt, Tobias Reuter | A-02 (neu) | Muss (Pflicht oder freiwillig offen) |
| V-05 | Schlaf, Sauna und Ausklang als planbare Termine mit Uhrzeit im Tagesablauf | Bennet Quast, Stefan Vogt, Mira Sonnleitner | A-02, A-03 | Soll |
| V-06 | Warnzeichen als ein kurzer Satz an der jeweiligen Übung, Inhalt von Physiotherapie und ärztlicher Abklärung, keine Warnfarbe auf der Seite | Jonas Brandt, Tobias Reuter, Vivien Castell, Ralf Kowalski, Bernd Hoffmann | A-04 | Muss (Inhalt fachlich klären) |
| V-07 | Gesundheitsangabe und Hinweis auf ärztliche Abklärung vor dem ersten Schritt | Ralf Kowalski, Jonas Brandt, Felix Adler | keine ID (neu) | Muss als Klärung, Umsetzung offen |
| V-08 | Glossar mit Satz, Superset, Zirkel, Block vor der Oberfläche, plus Erklärsatz auf Antippen | Nadine Pohl, Bernd Hoffmann, Aylin Demir, Ralf Kowalski | A-08 | Muss |
| V-09 | Varianten direkt tauschbar, in der Auswertung getrennt; Ausschlüsse persönlich, mit Herkunft am Eintrag | Tobias Reuter, Marco Keller, Jonas Brandt | A-04 | Muss |
| V-10 | Vorlagen speicherbar, in Dauer und Intensität anpassbar, Kern bleibt erhalten (Kurzfassung) | Stefan Vogt, Ulrike Stamm, Aylin Demir, Felix Adler | A-07 | Muss |
| V-11 | Wochenstunden und Wochenbelastung sichtbar; Verschieben zeigt Auswirkung auf die Restwoche | Matteo Ferrand, Stefan Vogt, Jana Petersen, Ulrike Stamm | A-02, A-10 | Muss |
| V-12 | Belastung als Verlauf über die Woche, nicht als Einzelwert | Ulrike Stamm, Matteo Ferrand | A-10 | Soll |
| V-13 | Unterscheidbare Einträge für Rennen, Reisetag, Ruhetag und Training | Matteo Ferrand, Jana Petersen | A-02 | Soll |
| V-14 | Ausdauer-Gliederung nach Dauer, Distanz, Pace oder Zone und Intervall, Pausen als Strecke, Zeit und Art | Lena Okafor, Matteo Ferrand, Henrik Solberg, Ulrike Stamm, Nadine Pohl | A-05, A-08, A-09, O-05 | Muss (Prinzip); Details O-05 |
| V-15 | Geh-Lauf-Vorlage als Einstieg, Intensität als Alltagsstufe ("so, dass du noch reden kannst") neben Pace | Kevin Lorenz, Deniz Aydin; Lena Okafor (Pace als Zahl) | A-05, A-08 | Soll |
| V-16 | Steigerungsbremse nach einer guten Woche, nicht wegklickbar; Höhe offen | Kevin Lorenz, Bernd Hoffmann | keine ID (neu) | Soll |
| V-17 | Gewicht und Intensität pro Satz wählbar: Kilo, Prozent vom 1RM oder RPE; geplante Kilo passen sich bei neuem 1RM an | Svenja Harms, Nadine Pohl | A-08 | Soll |
| V-18 | Pause pro Übung oder Satz einstellbar, Vorschlag mit Begründung, Pausen über fünf Minuten ohne Warnung | Svenja Harms, Aylin Demir, Marco Keller | A-09 | Soll |
| V-19 | Tempo und RIR als Angaben im Designer | Marco Keller, Mira Sonnleitner (Haltedauer), Deniz Aydin (Tempo) | A-08 | Soll (Prüfung, ob A-08 das schon deckt) |
| V-20 | Widerstandsart für Pilates-Geräte (Federn, Ring, Band), Stufen leicht, mittel, schwer mit Skala pro Gerät | Claudia Weidenfeld, Sophie Engel | A-04, A-08 | Soll |
| V-21 | Eigene Kategorie Pilates mit Mattenübungen wie The Hundred, Roll-up, Leg Circles | Claudia Weidenfeld | A-04, A-05 | Soll |
| V-22 | Hauptübungen Kniebeuge, Bankdrücken und Kreuzheben als eigene, gegliederte Einträge | Svenja Harms, Marco Keller | A-04 | Soll |
| V-23 | Seitenangabe, Haltedauer und Anspannung bei Mobility; langsam rein und langsam raus | Deniz Aydin | A-08 | Soll |
| V-24 | Warm-up, Hauptteil und Cool-down als Blocktypen; Lauf-ABC als eigener Block | Deniz Aydin, Lena Okafor | A-07 | Soll |
| V-25 | Hinweis bei Schwangerschaft und Rückbildung an passenden Übungen (fachliche Einordnung extern) | Claudia Weidenfeld | A-04 | Soll |
| V-26 | Suche nach Umgangssprache, Körperfigur, Material, Dauer und "ohne Gerät" | Aylin Demir, Petra Lindner, Deniz Aydin, Nadine Pohl | A-04, A-05 | Soll |
| V-27 | Bei belegtem Gerät gleichwertige Alternative vorschlagen | Aylin Demir, Tobias Reuter | A-04 | Soll |
| V-28 | Ziel pro Einheit in einem Satz im Designer | Ulrike Stamm | A-07 | Soll |
| V-29 | Monatssicht mit Phasen (Grundlage, Aufbau, Spitze, Übergang), Wettkampf als Fixpunkt, rückwärts planbar | Ulrike Stamm, Svenja Harms | A-02 | Soll |
| V-30 | Routinen und Serien kehren ohne Neuanlage zurück | Bennet Quast, Stefan Vogt, Kevin Lorenz, Jana Petersen | A-02 | Soll (O-04) |
| V-31 | Schichtwoche nach Dienstplan wählbar, Schichten eintragbar | Ralf Kowalski, Jana Petersen | A-02, A-03 | Soll |
| V-32 | Erholung zwischen Nachtdienst und Training sicherstellen | Jana Petersen | A-02 | Soll (Klärung) |
| V-33 | Startgewicht, Herantasten und Zustand "unbekannt" im Feld | Aylin Demir, Sophie Engel | A-08 | Soll |
| V-34 | Katalogpflege: Wer ergänzt Übungen, welche Pflichtfelder haben eigene Übungen | Bernd Hoffmann, Nadine Pohl | A-04, O-08 | Soll |
| V-35 | Verpflegung pro Stunde als Teil der Einheit | Henrik Solberg, Matteo Ferrand | keine ID | Kann (Umfang klären) |
| V-36 | Schwimmpause aus Tempo und Intervall berechnet | Henrik Solberg | A-09, O-06 | Kann |
| V-37 | Spontane Einheit aus Sportart und Dauer in Sekunden | Felix Adler | A-07 | Kann |
| V-38 | Wochenrückblick als Bild zum Teilen | Felix Adler, Stefan Vogt | A-10 | Kann (geparkt) |
| V-39 | Messwerte und Verlauf: Ruhepuls, Griffkraft, HRV | Bennet Quast | O-03 | Kann (geparkt) |
| V-40 | Trainingslager, Hitze, Höhe, Taper, Marathontempo | Matteo Ferrand, Henrik Solberg, Lena Okafor | keine ID | Kann (geparkt) |
| V-41 | Kurse anderer Anbieter, Teilen mit der Gruppe | Claudia Weidenfeld, Stefan Vogt | O-01 | Kann (geparkt) |
| V-42 | Rundung auf vorhandene Gewichtsscheiben | Svenja Harms | A-08 | Soll (Frage) |

## Konflikte

1. **Pausen standardmäßig sichtbar oder nur auf Wunsch (O-06).** Felix Adler will sie nur auf Wunsch. Claudia Weidenfeld will sie standardmäßig nur zwischen Übungen. Dagegen stehen Stefan Vogt, Bennet Quast, Lena Okafor, Matteo Ferrand, Nadine Pohl, Kevin Lorenz, Aylin Demir, Ralf Kowalski, Svenja Harms (für Satzpausen im Kraftblock). Vivien Castell schlägt einen Mittelweg vor: Fläche immer sichtbar, Zahl auf Wunsch. Meine Empfehlung ist dieser Mittelweg, entschieden ist nichts.
2. **Felix Adler widerspricht sich in den Dokumenten.** In seiner Zusammenfassung schreibt er, er nehme die Gesamtdauer inklusive Pausen an. In der Diskussion hält er an versteckten Pausen fest. Das muss er selbst klären, bevor der Punkt als Einigkeit gilt. Dominik Falk (scrum-master) hat Felix als einzige Gegenstimme festgehalten.
3. **Intervallpausen.** Marco Keller (bodybuilder) will Pausen nach der ganzen Runde. Ulrike Stamm, Matteo Ferrand, Lena Okafor und Nadine Pohl sagen, die Intervallpause ist Trainingsinhalt mit eigener Vorgabe. Kevin Lorenz will die Gehpause mitten im Intervall. Das ist O-05 und O-06.
4. **Ruhetag: Pflicht oder freiwillig, und ist Ruhe ein Training?** Felix will selbst entscheiden, ob Ruhe Pflicht ist. Mira Sonnleitner und Ulrike Stamm wollen kein Häkchen, weil Ruhe nicht bewertet werden darf. Mira sagt: Ruhe ist kein Training. Sophie Engel verweist auf A-02, wo Termine Trainings sind. Das ist ein Widerspruch zur bestehenden Anforderung.
5. **Gesundheitsabfrage.** Ralf Kowalski will einen Satz, den der Nutzer selbst anklickt. Sophie Engel fragt, woher die App weiß, dass die Ärztin zugestimmt hat. Jonas Brandt fordert Angaben vor dem ersten Schritt. Felix Adler sagt, Blutdruck gehört davor. Die Umsetzung ist offen, die Notwendigkeit ist weitgehend unbestritten (V-07).
6. **Verpflegung.** Henrik Solberg und Matteo Ferrand wollen sie in der Einheit. Felix Adler hält sie für Beiwerk. Matteo sagt zugleich, ein Müsliriegel sei keine Einheit. Bernd Hoffmann hält fest, Matteo habe gesagt, ein Espresso schon. Die beiden Aussagen widersprechen sich leicht, die Quelle ist nicht eindeutig. Verpflegung steht in keiner ID.
7. **Gewicht oder Widerstandsart.** Marco Keller will Gewicht und Wiederholungen pro Satz. Claudia Weidenfeld sagt, Reformer arbeitet mit Federn und Stufen. Eine Pflicht zur Kilo-Angabe würde dort ins Leere laufen. Empfehlung: Widerstand nach Art (V-20).
8. **Begriff Block.** Nadine Pohl meint einen Abschnitt mit eigenem Ziel. Svenja Harms meint einen Trainingsblock über Wochen. Deniz Aydin meint Warm-up, Hauptteil und Cool-down. Ohne Glossar redet man aneinander vorbei (V-08).
9. **Lauf-ABC.** Deniz Aydin sagt, es ist Aufwärmen. Sophie Engel fragt, ob es Training ist. Lena Okafor sagt, es ist täglich Pflicht. Die Einordnung entscheidet die Glossar-Frage.
10. **Ausschlussliste und ihre Quelle.** Tobias Reuter nennt "keine Sprünge" als Ausschluss von der Physiotherapie. Sophie Engel fragt, welche Liste gilt, wenn Physio und App sich widersprechen. Einigkeit besteht darin, dass die Herkunft am Eintrag steht (V-09).

## Offene Punkte O-01 bis O-08

Alle acht sind nicht entschieden. Die Meinungen sind Meinungen, meine Empfehlung ist eine Vorlage für den Auftraggeber.

- **O-01, Nutzerkreis:** Ulrike Stamm fragt, wer plant, der Sportler oder ein Trainer für ihn. Stefan Vogt sagt, die Familie sieht den Kalender vielleicht. Petra Lindner räumt am Ende auf. Sophie Engel fragt, wer "ich" ist. Empfehlung: Vor der Oberfläche klären, wer plant und wer sieht. Sichtbarkeit für andere ist ein eigener Punkt.
- **O-02, Geräte:** Matteo Ferrand und Henrik Solberg planen am Schreibtisch und wollen unterwegs abrufen. Petra Lindner, Ralf Kowalski und Claudia Weidenfeld wollen denselben Plan auf allen Geräten. Vivien Castell sagt, der Plan muss überall identisch sein. Empfehlung: Gleicher Stand überall als Anforderung, Gerätefrage beim Auftraggeber.
- **O-03, Protokoll absolvierter Einheiten:** Stimmen dafür: Matteo Ferrand, Henrik Solberg, Stefan Vogt, Svenja Harms (für Prozentvorgaben nach echtem 1RM), Ulrike Stamm, Bennet Quast, Lena Okafor. Petra Lindner will Fortsetzbarkeit, aber Erledigt-Status interessiert sie weniger. Tobias Reuter warnt, dass Protokoll nicht zur Erinnerung an "verpasste" Einheiten werden darf. Empfehlung: Soll-Ist-Vergleich als Soll, Umfang vom Auftraggeber.
- **O-04, Kalenderfunktionen:** Tagesansicht zuerst (Vivien Castell, Mira Sonnleitner). Wochenansicht mit Verschieben ist Minimum (Stefan Vogt, Kevin Lorenz, Marco Keller). Monatsansicht nur als Übersicht (Henrik Solberg, Bennet Quast). Serien für Routinen (Kevin Lorenz, Stefan Vogt, Bennet Quast, Svenja Harms, Henrik Solberg). Mira Sonnleitner warnt, Serien dürfen nicht zum Zwang werden. Aylin Demir hat wenig Interesse an Erinnerungen. Empfehlung: Tag und Woche als Muss, Serien als Soll, Monat und Erinnerungen als Kann.
- **O-05, Gliederung Ausdauer:** Breite Mehrheit: keine Sätze und Wiederholungen, sondern Dauer, Distanz, Pace oder Zone und Intervall (Lena Okafor, Matteo Ferrand, Henrik Solberg, Ulrike Stamm, Nadine Pohl, Kevin Lorenz, Jonas Brandt, Mira Sonnleitner). Ulrike Stamm fragt, welches Zonenmodell gilt und ob der Nutzer es ändern darf. Lena Okafor fragt, ob Pace ein Soll oder ein Richtwert ist. Empfehlung: Prinzip als Muss, Zonenmodell und Pace-Status als Fachfrage an rad-coach und marathonlaeuferin, Entscheidung beim Auftraggeber.
- **O-06, Pausen an welchen Stellen und wie sichtbar:** Die Ebenen Satz, Übung, Block, Einheit, Intervall und Serie wollen viele planbar haben (Nadine Pohl, Lena Okafor, Matteo Ferrand, Bennet Quast, Mira Sonnleitner, Deniz Aydin, Jonas Brandt, Henrik Solberg für Wechselzeit). Der Standard ist umstritten, siehe Konflikt 1. Empfehlung: Planbar auf allen Ebenen als Konsens, Fläche immer sichtbar, Zahl auf Wunsch (Vivien Castell). Die Standardentscheidung trifft der Auftraggeber.
- **O-07, Bildstil und Phasen:** Zwei Bilder (Ralf Kowalski, Aylin Demir, als Vermutung und Vorliebe). Start, Ende und häufigster Fehler als Minimum (Vivien Castell, Jonas Brandt). Mindestens drei Phasen plus Seite (Deniz Aydin). Mira Sonnleitner will Varianten mit Block und Gurt. Empfehlung: Mindestens Start, Ende und häufigster Fehler. Die Zahl entscheidet der Auftraggeber, die Fachaussage kommt von Jonas Brandt und Deniz Aydin.
- **O-08, eigene Übungen:** Dafür: Tobias Reuter, Deniz Aydin ("unbedingt"), Claudia Weidenfeld (Variante der Kursleitung), Nadine Pohl (mit gleichen Pflichtfeldern), Ralf Kowalski. Vorsicht: Aylin Demir, sie will eigene Übungen nur als Vorlage aus dem Katalog. Empfehlung: Erlauben ist eine Auftraggeber-Entscheidung. Wenn ja, mit Herkunft am Eintrag und Pflege-Regel (Bernd Hoffmann).

## Neue Fragen an den Auftraggeber

1. **Ruhe:** Ist Ruhe ein eigener Termintyp (V-04)? A-02 sagt, Termine sind Trainings. Ist Ruhe dann ein Training, und wie zählt ein abgesagter Ruhetag?
2. **Ruhetag:** Pflicht oder freiwillig (Felix Adler)? Gibt es ein Häkchen, und wenn nein, wie zeigt sich der Plan?
3. **Gesamtdauer:** Bestätigen, dass Pausen in der Gesamtdauer stehen? Felix Adler muss seine Position klären.
4. **Gesundheitsabfrage:** Wer bestätigt, dass die Ärztin zugestimmt hat (Sophie Engel, Ralf Kowalski)? Wie geht der Plan mit Blutdruckangaben um? Datenschutz: Ralf Kowalski fragt, wer die Daten bekommt. Das steht in keiner ID.
5. **Verpflegung:** Gehört sie in den Umfang, und wenn ja, zur Einheit oder zum Tag?
6. **Unterbrechung:** Was passiert, wenn Satz zwei schon liegt und man am Nachmittag weitermacht (Jana Petersen)? Zählt die Zeit einer unterbrochenen Einheit weiter (Petra Lindner)? Plan B muss vor der Umsetzung beantwortet sein.
7. **Schichten:** Sollen Schichten eingetragen werden können (Ralf Kowalski, Jana Petersen)? Wie wird Nachtdienst mit Erholung behandelt?
8. **Steigerung:** Gibt es eine Bremse nach einer guten Woche (V-16), und wie groß ist sie?
9. **Gewichte und Begriffe:** Rundung auf vorhandene Scheiben oder auf 2,5 kg (Svenja Harms)? Startgewicht "unbekannt" (Aylin Demir)? Ist Block verbindlich definiert (Nadine Pohl)?
10. **Lauf-ABC:** Warm-up oder Training (Deniz Aydin, Sophie Engel)?
11. **A-10:** Soll es ein prüfbares Kriterium geben, zum Beispiel Mindestkontrast und Schriftgröße, mit Zahlen von Fachleuten (Vivien Castell, Ulrike Stamm)?
12. **Geparkt bestätigen:** Trainingslager, Hitze und Höhe, Teilen mit der Gruppe, Kurse anderer Anbieter, Messwerte, Ästhetik gegen Benutzbarkeit. Bleibt das geparkt?
13. **Umfang:** Was lassen wir weg, wenn die Muss-Liste zu lang wird?

## Risiken

1. **Gesamtdauer ohne Pausen (Felix Adler, Bernd Hoffmann):** Die Woche rechnet sich schön, und man merkt es am Sonntag (Lena Okafor).
2. **Erholung fehlt im Plan (Stefan Vogt, Mira Sonnleitner, Ulrike Stamm, Henrik Solberg, Jonas Brandt):** Dauerbelastung sieht aus wie der Normalfall. Sehnen brauchen länger als Muskeln (Jonas Brandt). Ruhetage stehen nicht in A-02.
3. **Gesundheitshäkchen (Ralf Kowalski, Sophie Engel, Bernd Hoffmann):** Ein Klick wird als Freigabe gelesen, obwohl nur die Ärztin das weiß. Die Pflichten daraus kann ich nicht beurteilen. Das muss ein Fachmensch klären.
4. **Steigerung ohne Bremse (Kevin Lorenz, Bernd Hoffmann):** Einsteiger überlasten sich. Die Bremse darf nicht wegklickbar sein.
5. **Zu viele Warnungen (Felix Adler, Vivien Castell):** Wer genervt wegklickt, hört auch die wichtige Warnung nicht mehr.
6. **Verschieben ohne Blick auf die Woche (Stefan Vogt, Ulrike Stamm, Henrik Solberg, Jana Petersen):** Lücken oder Doppelbelastung bleiben unbemerkt.
7. **Unterbrechung und Krankheit (Petra Lindner, Jonas Brandt, Ulrike Stamm):** Der alte Plan wird einfach weitergefahren. Plan B ist offen.
8. **Katalogpflege (Bernd Hoffmann, Nadine Pohl):** Die Liste wächst, und niemand pflegt sie.
9. **Umfang und Muss-Inflation (Katharina Roth):** Die Vorschlagsliste hat 42 Einträge. Ich schreibe selbst viele Muss-Kandidaten. Wenn alles Muss ist, ist nichts Muss. Das ist mein Risiko, nicht nur das der Runde.
10. **Blinder Fleck der Produktverantwortung (Katharina Roth, nach Vivien Castell und Sophie Engel):** Ich halte mich selbst schnell für die typische Nutzerin. Die Aussage nach drei Wochen Nutzung zählt mehr als die erste Begeisterung.
11. **Felix Adlers widersprüchliche Positionen (Dominik Falk):** Wenn Einigkeit nicht sauber dokumentiert ist, wird später nachverhandelt.

## Nächste Schritte

1. **Auftraggeber entscheidet** O-01, O-02, O-06 und die Ruhe-Frage, bevor an der Oberfläche gearbeitet wird. Ich lege dafür eine Entscheidungsvorlage mit beiden Positionen je Punkt vor (Katharina Roth).
2. **Neue Anforderungen erst nach Bestätigung:** Ruhetag (V-04), Glossar (V-08), Warnzeichen-Satz (V-06). Dann bekommen sie die nächsten freien IDs, ab A-11. Vergebene IDs werden nicht neu benutzt. Abschnitt 1 bleibt unverändert.
3. **Fachfragen:** Jonas Brandt (`physiotherapeut`) klärt, welche Warnzeichen als Satz gelten. Der Inhalt kommt von dort, nicht von der App. Rad-coach und marathonlaeuferin klären Zonen und Pace-Status (O-05). Bodybuilder und powerlifterin klären Tempo, RIR und Rundung.
4. **Felix Adler (`stakeholder-felix`)** klärt seine Position zu versteckten Pausen, bevor Einigkeit dokumentiert wird.
5. **Glossar-Entwurf** durch Nadine Pohl und Bernd Hoffmann, Abnahme durch den Auftraggeber.
6. **Bis dahin:** `docs/anforderungen.md` bleibt in diesem Schritt unverändert. Das Ergebnisdokument ist kein Beschluss.
