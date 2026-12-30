import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { timingSafeEqual, createHash } from 'node:crypto';
import pg from 'pg';

pg.types.setTypeParser(1082, v => v);            // date bleibt 'JJJJ-MM-TT'
pg.types.setTypeParser(1700, Number);            // numeric
pg.types.setTypeParser(1184, v => new Date(v).toISOString());

// Tabelle -> Schlüssel und Datenspalten. Nur diese Namen kommen je in SQL vor.
const TABLES = {
  exercise: { keys: ['id'], cols: ['name', 'sport', 'weighted', 'base_id', 'deleted'] },
  unit: { keys: ['id'], cols: ['day', 'time', 'sport', 'title', 'goal', 'note', 'plan', 'status', 'deleted'] },
  set_log: { keys: ['unit_id', 'step'], cols: ['reps', 'weight', 'seconds', 'meters', 'rpe', 'skipped', 'done_at'] },
  setting: { keys: ['key'], cols: ['value'] },
};
const DEFAULTS = { weighted: false, deleted: false, skipped: false, time: '', title: '', goal: '', note: '', status: 'planned' };
const JSONB = new Set(['plan', 'value']);
const ORDER = ['exercise', 'unit', 'set_log', 'setting'];
const PUBLIC = {
  '/': ['index.html', 'text/html'], '/app.js': ['app.js', 'text/javascript'], '/logic.js': ['logic.js', 'text/javascript'],
  '/store.js': ['store.js', 'text/javascript'], '/style.css': ['style.css', 'text/css'], '/sw.js': ['sw.js', 'text/javascript'],
  '/manifest.json': ['manifest.json', 'application/manifest+json'], '/icon.svg': ['icon.svg', 'image/svg+xml'],
};

const columns = t => [...TABLES[t].keys, ...TABLES[t].cols];
const param = (col, v) => v === undefined ? DEFAULTS[col] ?? null : JSONB.has(col) ? JSON.stringify(v) : v;
const canon = v => JSON.stringify(v, (_, x) => x && typeof x === 'object' && !Array.isArray(x) ? Object.fromEntries(Object.entries(x).sort()) : x);
const same = (t, row, body) => TABLES[t].cols.every(c => {
  const a = row[c] ?? null, b = body[c] ?? DEFAULTS[c] ?? null;
  return c === 'done_at' ? Date.parse(a) === Date.parse(b) : canon(a) === canon(b);
});

/** Schreibt nur, wenn der Client die aktuelle Version kennt. Sonst 409 mit dem Serverstand. */
export async function upsert(db, table, body) {
  const { keys, cols } = TABLES[table];
  const where = keys.map((k, i) => `${k} = $${i + 1}`).join(' and ');
  const keyValues = keys.map(k => body[k]);
  const all = columns(table);
  const inserted = await db.query(
    `insert into ${table} (${all.join(', ')}) values (${all.map((_, i) => '$' + (i + 1)).join(', ')}) on conflict do nothing returning *`,
    all.map(c => param(c, body[c])));
  if (inserted.rowCount) return { status: 200, row: inserted.rows[0] };
  const updated = await db.query(
    `update ${table} set ${cols.map((c, i) => `${c} = $${keys.length + i + 1}`).join(', ')}, version = version + 1
     where ${where} and version = $${keys.length + cols.length + 1} returning *`,
    [...keyValues, ...cols.map(c => param(c, body[c])), body.version ?? 0]);
  if (updated.rowCount) return { status: 200, row: updated.rows[0] };
  const current = (await db.query(`select * from ${table} where ${where}`, keyValues)).rows[0];
  // Wiederholtes Senden derselben Daten (Antwort ging verloren) ist kein Konflikt.
  return { status: same(table, current, body) ? 200 : 409, row: current };
}

async function dump(db) {
  const out = {};
  for (const t of ORDER) out[t] = (await db.query(`select * from ${t}`)).rows;
  return out;
}

async function replaceAll(pool, data) {
  const db = await pool.connect();
  try {
    await db.query('begin');
    for (const t of [...ORDER].reverse()) await db.query(`delete from ${t}`);
    for (const t of ORDER) for (const row of data?.[t] ?? []) {
      const all = [...columns(t), 'version'];
      await db.query(`insert into ${t} (${all.join(', ')}) values (${all.map((_, i) => '$' + (i + 1)).join(', ')})`,
        all.map(c => c === 'version' ? row.version ?? 1 : param(c, row[c])));
    }
    await db.query('commit');
  } catch (e) { await db.query('rollback'); throw e; } finally { db.release(); }
}

const digest = s => createHash('sha256').update(s).digest();

export async function createApp({ databaseUrl, token }) {
  if (!token || token.length < 12) throw new Error('APP_TOKEN fehlt oder ist kürzer als 12 Zeichen');
  const pool = new pg.Pool({ connectionString: databaseUrl });
  pool.on('error', e => console.error('Datenbank:', e.message));
  await pool.query(await readFile(new URL('schema.sql', import.meta.url), 'utf8'));

  const send = (res, status, body, type = 'application/json') => {
    res.writeHead(status, {
      'content-type': type + '; charset=utf-8', 'cache-control': 'no-store', 'x-content-type-options': 'nosniff',
      'content-security-policy': "default-src 'self'; img-src 'self' data:; frame-ancestors 'none'", 'referrer-policy': 'no-referrer',
    });
    res.end(type === 'application/json' ? JSON.stringify(body) : body);
  };
  const readBody = async req => {
    const chunks = []; let size = 0;
    for await (const c of req) { size += c.length; if (size > 20e6) throw Object.assign(new Error('zu groß'), { status: 413 }); chunks.push(c); }
    try { return JSON.parse(Buffer.concat(chunks).toString() || '{}'); } catch { throw Object.assign(new Error('kein JSON'), { status: 400 }); }
  };

  const server = http.createServer(async (req, res) => {
    try {
      const path = new URL(req.url, 'http://x').pathname;
      if (req.method === 'GET' && Object.hasOwn(PUBLIC, path)) {
        const [file, type] = PUBLIC[path];
        return send(res, 200, await readFile(new URL('public/' + file, import.meta.url)), type);
      }
      if (!path.startsWith('/api/')) return send(res, 404, { error: 'nicht gefunden' });
      if (!timingSafeEqual(digest(req.headers.authorization ?? ''), digest('Bearer ' + token))) return send(res, 401, { error: 'Zugang verweigert' });
      const route = `${req.method} ${path.slice(5)}`;
      if (route === 'GET data') return send(res, 200, await dump(pool));
      if (route === 'PUT import') { await replaceAll(pool, await readBody(req)); return send(res, 200, { ok: true }); }
      if (route === 'DELETE data') { await replaceAll(pool, {}); return send(res, 200, { ok: true }); }
      const table = route.startsWith('PUT ') && route.slice(4);
      if (table && Object.hasOwn(TABLES, table)) {
        const { status, row } = await upsert(pool, table, await readBody(req));
        return send(res, status, row);
      }
      send(res, 404, { error: 'nicht gefunden' });
    } catch (e) {
      // Klasse 22/23: ungültige Daten. Alles andere ist ein Serverfehler und darf erneut versucht werden.
      const status = e.status ?? (/^2[23]/.test(e.code ?? '') ? 400 : 500);
      if (status === 500) console.error(e);
      send(res, status, { error: status === 500 ? 'Serverfehler' : e.message });
    }
  });
  server.on('close', () => pool.end());
  return server;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const port = Number(process.env.PORT ?? 3000);
  (await createApp({ databaseUrl: process.env.DATABASE_URL, token: process.env.APP_TOKEN }))
    .listen(port, () => console.log(`Trainingsplaner läuft auf Port ${port}`));
}
