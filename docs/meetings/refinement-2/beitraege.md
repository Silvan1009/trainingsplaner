# Refinement 2: Beiträge

Simulierte Runde, je Agent ein Beitrag, ungekürzt.

## advocatus-diaboli

*Viktor Lindqvist, in der Rolle des Gegenredners.*

Nehmen wir an, „eine Sitzung reicht“ ist falsch. Dann brauchen wir zuerst eine Beta, die eine echte Trainingswoche übersteht.

**1. In die Beta, in Baureihenfolge**
US-01, US-02, US-30, US-19, US-07, US-08, US-10, US-21, US-23, US-24, US-03a, US-15b

US-19 nur schlicht, mit Platzhalterbild: lieber zwanzig eigene Übungen als hundert ungeprüfte.

**2. Nicht in die Beta**
- Voller Katalog, erzeugte Bilder, Warnsätze (A-06, A-41, O-11)
- Uhr (US-22), auch wenn A-15 sie verlangt
- Wochenlast, Vorschau, Warnung (US-25 bis 27): Die Warnung braucht ohnehin Wochen an Daten (A-73).
- Mobility-Designer (US-12), obwohl A-34 Mobility nennt: der schmerzlichste Verzicht
- A-60 bis A-65 als Sonderfunktionen, Auswertungen, Glossar

**3. Größtes Risiko**
In einem Jahr ist das Vorhaben gescheitert, weil alles ein bisschen ging und nichts verlässlich: Am PC geplant, am Handy nicht da, nach dem Training die Werte weg. Vorgabe: Vor jeder weiteren Story läuft einmal am Stück: am PC planen, am Handy trainieren, unterbrechen, fortsetzen, am PC vergleichen. Ohne Datenverlust. Das würde mich überzeugen.

**4. Frage an den Auftraggeber**
Würden Sie die Beta wirklich benutzen, wenn sie nur Ihre selbst angelegten Übungen ohne richtige Bilder enthält?

## betriebs-ingenieur

**Urteil:** Die Beta darf hässlich sein, vergesslich nicht. Ab dem ersten echten Training liegen dort Daten, die keiner neu erzeugen kann (A-12).

**1. In die Beta, in Baureihenfolge**
US-01, US-02, US-30, US-07, US-19, US-08, US-10, US-12, US-03a, US-21, US-23, US-24

Dazu gehört **Sicherung mit Wiederherstellung**. Dafür gibt es noch keine Story und keine A-ID; `product-owner` müsste sie nach deiner Entscheidung aufnehmen.

**2. Nicht in die Beta**
Uhr (US-22; A-15 und A-79 bleiben damit vorerst offen), Wochenlast und Warnung (US-25 bis 27, später aus den Ist-Werten berechenbar), Serien und Erinnerungen, Wettkampf, Auswertungsgrafiken, großer Katalog und fertige Bilder.

**3. Wichtigste Vorgabe (Fachwissen)**
- Automatische tägliche Sicherung, getrennt vom Speicherort der App.
- Zusätzlich Export aller Daten als Datei, per Knopf.
- Vor Abnahme einmal in eine leere Installation zurückspielen und vergleichen.
- Vor jedem Update sichern; Pläne, Ist-Werte und eigene Übungen bleiben unverändert (A-19).
- Schlägt Sicherung oder Abgleich zwischen Handy und PC fehl, zeigt die App das an. Wer merkt es sonst? Du bist der Einzige (A-11).
- Training muss ohne Netz weiterlaufen (Vorschlag).

Mein größtes Risiko: „Synchronisiert“ wird für „gesichert“ gehalten. Ein gelöschter Eintrag synchronisiert sich tadellos.

**4. Frage**
Dürfen deine Trainingsdaten bei einem Anbieter im Netz liegen, oder nur auf eigenen Geräten?

## engineering-teamleiter

**Urteil:** Stufe eins ist eine Kette: planen, trainieren, erfassen, und zwar auf Handy und PC mit demselben Stand. Was nicht daran hängt, wartet.

**1. In die Beta, in Baureihenfolge**
1. US-01: Kalender, inklusive gemeinsamem Datenstand
2. US-02: Einheit anlegen
3. US-19: eigene Übung
4. US-07: Kraft-Designer
5. US-08: Pausen
6. US-10: Ausdauer
7. US-12: Mobility
8. US-30: Einheit ansehen
9. US-21: am Handy trainieren
10. US-23: unterbrechen und fortsetzen
11. US-24: nachtragen und vergleichen
12. US-25: Wochenlast

Geht nur die Hälfte: US-01, 02, 19, 07, 21, 24. Das wäre aber nur Kraft.

**2. Nicht in die Beta**
Uhr (US-22; A-15 und A-79 sind damit vorerst offen), Vorschau und Warnung (US-26, 27; O-12 offen), Kürzen, Serien, Ziehen, Wettkampf, Auswertungsgrafiken, neue Trainingsmethoden, vollständiger Katalog mit Bildern (A-04, A-06).

**3. Wichtigstes Risiko**
- **Anlass:** Katalog und Bilder sind unbestätigt und in einer Sitzung nicht seriös zu füllen.
- **Folge:** Die Beta wird breit, aber unbenutzbar.
- **Gegenmaßnahme:** Kleine Startliste, Platzhalterbilder, eigene Übungen früh. Nach jeder Story muss die App lauffähig bleiben.

`product-owner` sollte vorher den Phasenwechsel in `docs/anforderungen.md` festhalten (R-01, R-02).

**4. Frage an den Auftraggeber**
Darf die App bei einem Online-Dienst laufen, notfalls kostenpflichtig, damit Handy und PC denselben Stand haben?

## mobile-entwickler

**Urteil:** Machbar, wenn die Beta im Keller ohne Empfang läuft und keinen Satz verliert. Alles andere ist Schreibtisch.

**1. In die Beta (Baureihenfolge)**
US-01, US-02, US-19, US-07, US-08, US-10, US-30, US-03a, US-21, US-23, US-51, US-24

**2. Nicht in die Beta**
- Uhr (US-22, S13). Das verfehlt vorerst A-15 und A-79 und muss offen so benannt werden.
- Erinnerungen, Serien (US-03b)
- Wochenlast, Warnung, Grafiken (US-25 bis US-28b)
- Vollkatalog und fertige Bilder: kleine Startliste mit Platzhaltern, Rest über US-19

**3. Risiko und Technik**
Größtes Risiko: Daten weg oder überschrieben. Jeder „Fertig“-Tipp wird sofort lokal gespeichert (A-23), und ein alter PC-Stand darf nie Ist-Werte vom Handy überschreiben.

Technik: eine installierbare, offlinefähige Web-App für Handy und PC, lokal zuerst, mit kleinem Abgleichdienst und Export als Sicherung. Timer rechnen mit Zeitstempeln und der Bildschirm bleibt im Training an, denn bei gesperrtem Handy ist auf Signale kein Verlass.

Vor „fertig“: einmal echt trainieren, mit Flugmodus, Anruf und abgeschossener App.

**4. Frage an den Auftraggeber**
Reicht dir die erste Beta ohne Uhr, und falls nein: Welche Uhr und welches Handy trägst du?

## nutzer-anwalt

**Urteil:** Die Beta taugt, wenn er eine normale Woche in wenigen Minuten planen und jeden Satz mit einem Tipp erfassen kann. Muss er viel tippen, öffnet er sie nicht mehr.

**1. In die Beta, in Baureihenfolge**
1. US-01 Kalender, PC und Handy mit demselben Stand
2. US-02 Einheit anlegen
3. US-19 eigene Übung
4. US-07 Kraft, samt Pausen
5. US-10 Ausdauer
6. US-12 Mobility
7. US-15b Vorlagen
8. US-03a Verschieben
9. US-30 Einheit ansehen
10. US-21 am Handy trainieren
11. US-23 Unterbrechen
12. US-24 Nachtragen und Vergleich

**2. Nicht in die Beta**
Uhr, Warnung (O-12 offen), Lastvorschau, Auswertungsgrafiken, Wettkampf, Lager, Verpflegung, Körperfigur, Bezugswerte, Sondermethoden (A-86) und der vollständige Katalog mit Bildern. Das ist nur verschoben, nicht gestrichen. Die Uhr gehört zu A-15, ihr Fehlen muss er also wissen.

**3. Wichtigste Vorgabe: wenig tippen (A-11, A-48)**
- Planwerte sind als Ist vorbelegt.
- Eine Vorlage ersetzt das Neubauen.
- Eine kleine Startliste seiner Übungen ist schon drin. Niemand soll erst einen Katalog pflegen.
- Ziel, Notiz und RPE bleiben freiwillig.

Größtes Risiko: Ein Eintrag geht zwischen Handy und PC verloren. Dann traut er der App nicht mehr.

**4. Frage an den Auftraggeber**
Wie sieht deine normale Trainingswoche aus, mit welchen Einheiten und Übungen? Daraus entsteht die Startliste.

## product-owner

**Katharina Roth** (wippt auf den Zehen): Beta heißt, du planst deine nächste Woche, trainierst sie und siehst danach, was wirklich war. Alles andere: schön, aber nicht jetzt.

**1. In die Beta (Baureihenfolge, meine Empfehlung)**
US-01, US-02, US-16, US-07, US-08, US-10, US-12, US-30, US-15b, US-21, US-23, US-24

Zuschnitt: Kalender nur Tag und Woche, Datum ändern statt Ziehen. US-16 nur Textsuche, plus eigene Übung mit Name und Sportart (Minimum aus US-19).

**2. Nicht in die Beta**
- Uhr (US-22)
- Wochenlast, Vorschau, Warnung (US-25 bis 27): erst Daten sammeln
- Auswertung, Körperfigur, fertige Illustrationen (Platzhalter)
- Wettkampf, Koppeln, Verpflegung, Serien, Kurzfassung
- Sondermethoden (US-52)

Die Anforderungen bleiben gültig, sie kommen nur später.

**3. Wichtigste Vorgabe**
Kein Datenverlust. Fertig ist es, wenn:
- eine am PC geplante Einheit am Handy erscheint,
- sie nach Sperrbildschirm oder Absturz an derselben Stelle weiterläuft (A-23),
- die Ist-Werte danach am PC stehen (A-12, A-15).

Ob das auch ohne Empfang gehen muss, ist noch ungeklärt (US-21). Und Achtung, mein blinder Fleck: Ich würde das sofort benutzen. Entscheidend ist, ob **du** es tust.

**4. Frage an den Auftraggeber**
Welche Einheiten willst du in den ersten zwei Wochen mit der Beta wirklich trainieren, und wo? Danach fülle ich den Katalog und prüfe den Schnitt.

## scrum-master

**Runde eröffnet.** Ziel: Beta-Schnitt. Teilnehmer: ich und mein Skyr. Timebox: 220 Wörter. Der Schnitt ist ein Vorschlag, die Priorität legen Auftraggeber und `product-owner` fest.

**1. In die Beta, in Baureihenfolge**

*Erst ein Durchstich, am Handy und PC benutzbar:*
1. US-01 Kalender, Daten auf beiden Geräten
2. US-02 Einheit anlegen
3. US-07 Kraft-Designer, mit kleiner Übungsliste
4. US-30 Einheit ansehen
5. US-21 Am Handy trainieren
6. US-24 Nachtragen, Plan/Ist

*Dann verbreitern:*

7. US-08 Pausen
8. US-10 Lauf und Rad
9. US-23 Unterbrechen/Fortsetzen
10. US-03a Verschieben
11. US-12 Mobility
12. US-25 Wochenlast

**2. Nicht in die Beta**

Uhr (US-22; A-15 bleibt damit teilweise offen), Warnung und Vorschau (US-26/27), Kurzfassung, Serien, Wettkampf, voller Katalog, fertige Übungsbilder (Platzhalter), Auswertungsgrafiken.

**3. Größtes Risiko**

Zwölf Stories, darunter mehrere große, in einer Sitzung: Das ist ein Sprint mit Kniebeuge und Bergintervallen am selben Tag. Vorgabe: Nach jedem Schritt ab 6 läuft die App und speichert verlässlich. Wird es knapp, fällt von hinten weg. Gleichstand zwischen Handy und PC wird zuerst geprüft, nicht zuletzt.

**4. Frage an den Auftraggeber**

Dürfen deine Trainingsdaten bei einem Online-Dienst liegen, für den du gegebenenfalls ein Konto anlegst?

**Ergebnis:** Durchstich vor Breite. Timebox um.

## security-experte

**Dr. Farah Nasser**

**Urteil:** Die Beta ist machbar, wenn sie wenig erhebt und nichts verliert. Sobald echte Trainingswerte darin stehen, ist sie keine Attrappe mehr.

**1. In die Beta, in Baureihenfolge**
US-01, US-02, US-16, US-07, US-08, US-10, US-12, US-30, US-21, US-23, US-24, US-03a

**2. Ausdrücklich nicht**
- Uhr (US-22): ein weiteres Gerät mit Daten
- Erinnerungen (US-03b): Sichtbarkeit am Sperrbildschirm ist ungeklärt
- Schlaf und Sauna (US-04, A-14): sensibel, später
- Analyse- oder Werbedienste, Standort und Laufrouten

**3. Wichtigste Vorgabe**
„Wer kann das sehen?“ Planen an Handy und PC (A-15) heißt, die Daten müssen zwischen beiden wandern. Pflicht für die Beta:
- Zugang nur für dich (A-11), Übertragung verschlüsselt
- Bei Handyverlust den Zugang vom PC aus sperren können
- Export, getestete Wiederherstellung und vollständiges Löschen
- An KI-Tools (R-02) gehen nur erfundene Testdaten, keine echten Ist-Werte

Export und Löschen haben noch keine A-ID. Das Backlog sagt: vor der Entwicklung erneut vorlegen. Das tue ich hiermit; `product-owner` sollte sie nach deiner Entscheidung aufnehmen.

**4. Frage an den Auftraggeber**
Dürfen deine Trainingsdaten auf einem Server im Internet liegen, damit Handy und PC sich von überall abgleichen, oder sollen sie nur auf deinen eigenen Geräten bleiben?

## senior-entwickler

**Urteil:** Machbar, wenn die Beta planen, trainieren und speichern sauber kann. „Einfach synchronisieren“ ist nur auf der Folie einfach.

**1. In die Beta, in Baureihenfolge**
1. US-02 (inklusive Datum und Uhrzeit ändern)
2. US-01 (zuerst Woche und Tag)
3. US-30
4. US-07
5. US-08
6. US-10 (ohne verschachtelte Intervalle)
7. US-12
8. US-19 (fängt Kataloglücken auf)
9. US-21
10. US-23
11. US-24
12. US-15b (sonst tippst du jede Woche alles neu)

**2. Nicht in die Beta**
Uhr (US-22; A-15 bleibt damit teilweise offen), Ziehen, Serien, Kürzen, Wochenlast und Warnung (US-25 bis 27), Auswertung, Wettkampf, Koppel, Sondermethoden (US-52), fertige Illustrationen (Platzhalter; A-06 noch nicht erfüllt).

**3. Wichtigstes Risiko: verlorene Ist-Werte**
Abnahme: Flugmodus, nach Satz 2 von 3 die App abschießen, neu öffnen: Sie steht bei Satz 3, beide Sätze sind da. Und wenn Handy und PC dieselbe Einheit offline ändern? Nichts darf still verschwinden.

**Technik:** Eine installierbare Web-App in TypeScript, die zuerst lokal in IndexedDB speichert. Abgeglichen wird über einen gehosteten Dienst wie Supabase. Meine Vermutung: Das Pausensignal bei gesperrtem Bildschirm wird wacklig, also früh am echten Handy testen.

**4. Frage an den Auftraggeber**
Dürfen deine Trainingsdaten bei einem Cloud-Dienst liegen, für den du selbst ein Konto anlegst?

## senior-tester

**Urteil:** Machbar, wenn die Beta wenig kann und das richtig. „Sieht gut aus“ ist kein Testergebnis.

**1. In die Beta, in Baureihenfolge**
US-01, US-02, US-19, US-07, US-08, US-10, US-09 (mit US-43), US-30, US-21, US-23, US-24, US-25

**2. Nicht in die Beta**
- Uhr (US-22), obwohl A-15 sie verlangt: als Lücke offen benennen
- Warnung US-27: Schwelle fehlt (O-12)
- Mobility/Yoga-Designer (US-12), Kürzen, Serien, Wettkampf, Auswertungsgrafiken

**3. Wichtigste Vorgabe: Rechnen und Speichern automatisch prüfen**
- A-21/A-57: die Beispiele aus US-09 ergeben 33/27 und 15/15.
- A-75: nur Distanz heißt „unvollständig“, nicht 0.
- A-38: heute und 6 Tage zurück zählen, der 7. Tag davor nicht. Auch über Mitternacht und Zeitumstellung.
- A-23: App mitten im Satz schließen, neu öffnen: gleiche Stelle, kein Wert weg.
- Am PC geplant, am Handy trainiert: nichts doppelt, nichts überschrieben.

Interessant: US-23 sagt „Einheit derselben Art“, A-78 „Termin derselben Sportart“ und ohne Folgetermin offen. Gebaut und geprüft wird nach A-78.

**4. Frage an den Auftraggeber**
Trainierst du an Orten ohne Netz, und muss die Beta dort vollständig funktionieren?

## software-architekt

**Urteil:** Die Beta ist machbar, wenn Plan und Ist von Anfang an *zwei Begriffe* sind. Das lässt sich später nur schwer nachrüsten.

**1. In die Beta (Baureihenfolge)**
US-02, US-16, US-07, US-08, US-10, US-12, US-01 (mit Öffnen aus US-30), US-03a, US-21, US-23, US-24, US-25

Für US-23 gilt A-78, die Story zitiert noch A-47.

**2. Nicht in die Beta**
Uhr (US-22), Serien und Erinnerungen, Vorlagen und Kürzen, Warnung (US-27, anfangs ohnehin „zu wenig Daten“), Wettkampf, Koppel, Auswertungsgrafiken, vollständiger Katalog und Übungsbilder (Platzhalter). Das sind Lücken gegenüber den Anforderungen, keine Streichungen.

**3. Vorgabe**
Beim Einplanen entsteht eine **Kopie**. Ändert sich später eine Übung, bleiben geplante Einheit und Ist unverändert (A-12). Jede Übung behält eine feste Kennung, auch nach Umbenennung.

Technikvorschlag: eine installierbare Web-App für Handy und PC, die lokal speichert und ohne Netz funktioniert. Dazu kommen ein kleiner Abgleichdienst für die eine Person und ein Datenexport.

**4. Frage an den Auftraggeber**
Dürfen Ihre Trainingsdaten bei einem externen Anbieter liegen, damit Handy und PC sich abgleichen (A-15)?

## ui-ux-entwickler

**Urteil:** Die Beta ist ein Kalender, aus dem man trainiert. Sitzt die Runde Planen → Fertig → Vergleichen nicht am Daumen, hilft keine Grafik.

**1. In die Beta, in Baureihenfolge**
US-01, US-02, US-30, US-07, US-19, US-08, US-10, US-12, US-03a, US-21, US-23, US-24

Dazu eine kleine Startliste an Übungen. US-19 schließt die Lücken. US-01 heißt: Handy und PC zeigen denselben Stand.

**2. Nicht in die Beta**
Uhr (US-22; A-15 und A-79 bleiben damit vorerst offen), Serien und Erinnerungen, Wochenlast und Warnung, Auswertung, Wettkampf, Koppeln, Kurzfassung, Vorlagen, Sondermethoden. Am Handy vorerst „Verschieben“ per Knopf, Ziehen nur am PC (A-16 nur teilweise).

**3. Risiko und Vorgabe**
Zeig mir den leeren Zustand: Jeder leere Tag braucht „+ Einheit“. Im Training ein Schritt, ein großes „Fertig“, ein Tipp mit einer Hand (A-85).

Technik: eine installierbare Web-App für Handy und PC, die im Training auch ohne Netz speichert. Ein kleiner gehosteter Datenbankdienst gleicht beide Geräte ab, nur mit deiner Anmeldung.

**4. Frage an den Auftraggeber**
Dürfen deine Trainingsdaten bei einem Dienst im Netz liegen, für den du ein Konto anlegst?
