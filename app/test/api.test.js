// Braucht eine leere PostgreSQL-Datenbank in TEST_DATABASE_URL; ihr Inhalt wird gelöscht.
import test from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from '../server.js';

const databaseUrl = process.env.TEST_DATABASE_URL, token = 'test-schluessel-1234';

test('API', { skip: !databaseUrl && 'TEST_DATABASE_URL nicht gesetzt' }, async t => {
  const server = await createApp({ databaseUrl, token });
  await new Promise(r => server.listen(0, r));
  const base = `http://localhost:${server.address().port}`;
  t.after(() => server.close());
  const call = async (method, path, body, auth = 'Bearer ' + token) => {
    const res = await fetch(base + '/api/' + path, { method, headers: { authorization: auth }, body: typeof body === 'string' ? body : body && JSON.stringify(body) });
    return { status: res.status, body: await res.json() };
  };
  await call('DELETE', 'data');
  const unit = { id: 'u1', day: '2026-12-30', sport: 'kraft', plan: { blocks: [] } };

  await t.test('ohne oder mit falschem Schlüssel kein Zugriff', async () => {
    assert.equal((await call('GET', 'data', undefined, '')).status, 401);
    assert.equal((await call('GET', 'data', undefined, 'Bearer falsch')).status, 401);
    assert.equal((await fetch(base + '/../server.js')).status, 404);
  });
  await t.test('wiederholtes Speichern ergibt eine Einheit, veralteter Stand einen Konflikt', async () => {
    assert.equal((await call('PUT', 'unit', unit)).body.version, 1);
    assert.equal((await call('PUT', 'unit', unit)).status, 200);
    assert.equal((await call('PUT', 'unit', { ...unit, version: 1, title: 'PC' })).body.version, 2);
    const stale = await call('PUT', 'unit', { ...unit, version: 1, title: 'Handy' });
    assert.equal(stale.status, 409);
    assert.equal(stale.body.title, 'PC');
    assert.equal((await call('GET', 'data')).body.unit.length, 1);
  });
  await t.test('Ist-Werte: je Schritt eine Zeile, nicht still überschreibbar', async () => {
    const log = { unit_id: 'u1', step: 'a/1', reps: 8, weight: 82.5, done_at: '2026-12-30T10:00:00.000Z' };
    assert.equal((await call('PUT', 'set_log', log)).status, 200);
    assert.equal((await call('PUT', 'set_log', log)).status, 200);
    assert.equal((await call('PUT', 'set_log', { ...log, weight: 100 })).status, 409);
    assert.equal((await call('GET', 'data')).body.set_log[0].weight, 82.5);
  });
  await t.test('ungültige Daten werden abgewiesen', async () => {
    assert.equal((await call('PUT', 'exercise', { id: 'e', name: ' ', sport: 'kraft' })).status, 400);
    assert.equal((await call('PUT', 'unit', '{kaputt')).status, 400);
    assert.equal((await call('PUT', 'pg_user', {})).status, 404);
  });
  await t.test('Export, Löschen, Wiederherstellen; fehlerhafte Sicherung ändert nichts', async () => {
    const backup = (await call('GET', 'data')).body;
    await call('DELETE', 'data');
    assert.equal((await call('GET', 'data')).body.unit.length, 0);
    assert.equal((await call('PUT', 'import', backup)).status, 200);
    assert.deepEqual((await call('GET', 'data')).body, backup);
    assert.equal((await call('PUT', 'import', { unit: [{ id: 'kaputt' }] })).status, 400);
    assert.deepEqual((await call('GET', 'data')).body, backup);
  });
});
