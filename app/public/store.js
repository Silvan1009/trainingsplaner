// Lokaler Stand plus Ausgangskorb: jede Eingabe ist sofort gespeichert und geht raus, sobald Netz da ist.
const KEY = 'tp.store';
const IDS = { exercise: ['id'], unit: ['id'], set_log: ['unit_id', 'step'], setting: ['key'] };
export const rowId = (table, row) => IDS[table].map(k => row[k]).join('|');

const empty = () => ({ data: { exercise: {}, unit: {}, set_log: {}, setting: {} }, outbox: {}, conflicts: {} });
let state = empty();
try { state = JSON.parse(localStorage.getItem(KEY)) ?? empty(); } catch { /* beschädigter Speicher: neu vom Server laden */ }
export let token = localStorage.getItem('tp.token') ?? '';
export let status = '';
let listener = () => {};
let running = null;

const save = () => localStorage.setItem(KEY, JSON.stringify(state));
export const onChange = fn => { listener = fn; };
export const all = table => Object.values(state.data[table]).filter(r => !r.deleted);
export const get = (table, id) => state.data[table][id];
export const conflicts = () => Object.entries(state.conflicts);
export const pending = () => Object.keys(state.outbox).length;

export function put(table, row) {
  const id = rowId(table, row), key = `${table}:${id}`;
  const version = state.data[table][id]?.version ?? 0;
  state.data[table][id] = { ...row, version };
  state.outbox[key] = { table, id, seq: (state.outbox[key]?.seq ?? 0) + 1 };
  save();
  sync();
}

export function setToken(value) { token = value; localStorage.setItem('tp.token', value); return sync(); }

export async function api(method, path, body) {
  const res = await fetch('/api/' + path, { method, headers: { authorization: 'Bearer ' + token, 'content-type': 'application/json' }, body: body && JSON.stringify(body) });
  const json = await res.json().catch(() => ({}));
  if (!res.ok && res.status !== 409) throw Object.assign(new Error(json.error ?? res.statusText), { status: res.status });
  return { status: res.status, body: json };
}

async function push() {
  // Reihenfolge: Einheit vor ihren Ist-Werten.
  const order = Object.keys(IDS);
  const items = Object.entries(state.outbox).sort((a, b) => order.indexOf(a[1].table) - order.indexOf(b[1].table));
  for (const [key, { table, id, seq }] of items) {
    let res;
    try { res = await api('PUT', table, state.data[table][id]); }
    catch (e) {
      if (e.status !== 400) throw e;
      state.conflicts[key] = { table, id, mine: state.data[table][id], theirs: null, error: e.message };
      delete state.outbox[key];
      continue;
    }
    if (res.status === 409) {
      // Nichts still überschreiben: beide Stände behalten, der Nutzer wählt.
      state.conflicts[key] = { table, id, mine: state.data[table][id], theirs: res.body };
      state.data[table][id] = res.body;
      delete state.outbox[key];
    } else {
      state.data[table][id].version = res.body.version;
      if (state.outbox[key]?.seq === seq) delete state.outbox[key];
    }
    save();
  }
}

export function resolve(key, keepMine) {
  const c = state.conflicts[key];
  delete state.conflicts[key];
  if (keepMine) {
    state.data[c.table][c.id] = { ...c.mine, version: c.theirs?.version ?? 0 };
    state.outbox[key] = { table: c.table, id: c.id, seq: 1 };
  }
  save();
  sync();
  listener();
}

async function pull() {
  const { body } = await api('GET', 'data');
  for (const table of Object.keys(IDS)) {
    const next = Object.fromEntries(body[table].map(r => [rowId(table, r), r]));
    for (const { table: t, id } of Object.values(state.outbox)) if (t === table) next[id] = state.data[t][id];
    state.data[table] = next;
  }
}

async function run() {
  try {
    do { await push(); } while (pending());
    const before = JSON.stringify(state.data);
    await pull();
    save();
    status = 'gespeichert';
    if (JSON.stringify(state.data) !== before) listener('data');
  } catch (e) {
    status = e.status === 401 ? 'Zugangsschlüssel fehlt oder ist falsch' : e.status ? e.message : 'ohne Netz, wird nachgereicht';
    save();
  }
  listener('status');
}

export function sync() {
  if (!token) return Promise.resolve();
  return running ??= run().finally(() => { running = null; });
}

export async function replaceAll(data) {
  if (data) await api('PUT', 'import', data); else await api('DELETE', 'data');
  state = empty();
  save();
  await sync();
  listener('data');
}

export const exportData = async () => (await api('GET', 'data')).body;
