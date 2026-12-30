# Trainingsplaner, Betaversion

Web-App für Handy und PC, Web-API in Node, PostgreSQL. Umfang: `../docs/meetings/refinement-2/ergebnis.md`.

## Auf einem Server starten

Voraussetzung: ein Rechner mit Docker und eine Domain, die auf ihn zeigt.

```bash
cp .env.example .env
```

In `.env` die Domain, ein Datenbankpasswort (nur Buchstaben und Ziffern) und einen Zugangsschlüssel mit mindestens 12 Zeichen eintragen. Einen Schlüssel erzeugt:

```bash
openssl rand -hex 24
```

```bash
docker compose up -d --build
```

Dann die Domain am PC und am Handy öffnen, unter „Einstellungen“ den Zugangsschlüssel eintragen und am Handy „Zum Startbildschirm hinzufügen“ wählen.

## Lokal ausprobieren

Mit einer laufenden PostgreSQL-Datenbank:

```bash
npm install
```

```bash
DATABASE_URL=postgres://user:passwort@localhost:5432/training APP_TOKEN=mindestens-zwoelf-zeichen npm start
```

## Tests

```bash
TEST_DATABASE_URL=postgres://user:passwort@localhost:5432/training_test npm test
```

Die Testdatenbank wird dabei geleert.

## Sichern und Wiederherstellen

- In der App: Einstellungen, „Alle Daten exportieren“ und „Aus Datei wiederherstellen“.
- Auf dem Server: täglich eine Datei in `backups/`. Sie liegt auf demselben Rechner; für den Ernstfall regelmäßig woandershin kopieren. Alte Dateien werden nicht automatisch entfernt.

Zurückspielen (überschreibt die Datenbank):

```bash
docker compose exec -T db psql -U training training < backups/training-JJJJ-MM-TT.sql
```

## Regeln zum Abgleich

Jede Eingabe wird zuerst auf dem Gerät gespeichert und bei Netz übertragen. Wurde derselbe Eintrag auf zwei Geräten geändert, fragt die App, welche Fassung gilt.

## Noch nicht enthalten

- Uhr, Wochenlast und Warnung, Auswertungen, Serien, Vorlagen, Kurzfassung, Wettkampf, Koppeln, Verpflegung, Sondermethoden
- Übungsbilder (überall Platzhalter), Warnsätze, vollständiger Katalog
- Ziehen im Kalender (Verschieben geht über Datum und Uhrzeit)
- Automatisches Weiterschalten bei reinen Distanzschritten (braucht Ortung)
- Tonsignal am Pausenende (nur Vibration, und nur bei offenem Bildschirm)
