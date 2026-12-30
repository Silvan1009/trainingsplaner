create table if not exists exercise (
  id text primary key,
  name text not null check (length(trim(name)) > 0),
  sport text not null,
  weighted boolean not null default false,
  base_id text,
  version integer not null default 1,
  deleted boolean not null default false
);
create table if not exists unit (
  id text primary key,
  day date not null,
  time text not null default '',
  sport text not null,
  title text not null default '',
  goal text not null default '',
  note text not null default '',
  plan jsonb not null,
  status text not null default 'planned' check (status in ('planned','active','paused','done')),
  version integer not null default 1,
  deleted boolean not null default false
);
-- Ist-Werte getrennt vom Plan, eine Zeile je ausgeführtem Schritt
create table if not exists set_log (
  unit_id text not null references unit (id) on delete cascade,
  step text not null,
  reps numeric,
  weight numeric,
  seconds numeric,
  meters numeric,
  rpe integer check (rpe between 1 and 10),
  skipped boolean not null default false,
  done_at timestamptz not null,
  version integer not null default 1,
  primary key (unit_id, step)
);
create table if not exists setting (
  key text primary key,
  value jsonb not null,
  version integer not null default 1
);

-- Kleine Startliste; Bilder sind Platzhalter, weitere Übungen legt der Nutzer selbst an.
insert into exercise (id, name, sport, weighted) values
  ('x-kniebeuge', 'Kniebeuge (Langhantel)', 'kraft', true),
  ('x-kreuzheben', 'Kreuzheben', 'kraft', true),
  ('x-bankdruecken', 'Bankdrücken', 'kraft', true),
  ('x-schulterdruecken', 'Schulterdrücken', 'kraft', true),
  ('x-rudern', 'Rudern (Kurzhantel)', 'kraft', true),
  ('x-klimmzug', 'Klimmzug', 'kraft', false),
  ('x-ausfallschritt', 'Ausfallschritt', 'kraft', true),
  ('x-beinbeuger', 'Beinbeuger', 'kraft', true),
  ('x-wadenheben', 'Wadenheben', 'kraft', true),
  ('x-swing', 'Kettlebell-Wechselswing', 'kraft', true),
  ('x-plank', 'Plank', 'kraft', false),
  ('x-deadbug', 'Dead Bug', 'kraft', false),
  ('x-9090', '90/90-Sitz', 'mobility', false),
  ('x-ausfall-dehnung', 'Ausfallschritt-Dehnung', 'mobility', false),
  ('x-hueftkreisen', 'Hüftkreisen', 'mobility', false),
  ('x-hocke', 'Tiefe Hocke', 'mobility', false),
  ('x-schmetterling', 'Schmetterling', 'yoga', false),
  ('x-drache', 'Drache', 'yoga', false),
  ('x-raupe', 'Raupe', 'yoga', false),
  ('x-savasana', 'Savasana', 'yoga', false)
on conflict (id) do nothing;
