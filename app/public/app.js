import * as S from './store.js';
import { SPORTS, ENDURANCE, BLOCKS, REST_KINDS, SET_TYPES, flatten, totals, validate, nextIndex, resumable, iso, addDays, monday, clock } from './logic.js';

const view = document.getElementById('view');
const today = () => iso(new Date());
const uid = () => Array.from(crypto.getRandomValues(new Uint8Array(12)), b => b.toString(16).padStart(2, '0')).join('');
const stored = (key, fallback = null) => { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } };
const keep = (key, value) => value == null ? localStorage.removeItem(key) : localStorage.setItem(key, JSON.stringify(value));
const num = v => v === '' ? null : Number(String(v).replace(',', '.'));
const de = day => new Date(day + 'T12:00:00').toLocaleDateString('de-DE', { weekday: 'short', day: '2-digit', month: '2-digit' });

// Elemente nur über textContent: Eingaben werden nie als HTML gelesen.
function h(tag, props = {}, ...children) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (v == null || v === false) continue;
    if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else if (k === 'class') el.className = v;
    else if (k === 'style') el.style.cssText = v;
    else el[k] = v;
  }
  el.append(...children.flat(Infinity).filter(c => c != null && c !== false));
  return el;
}
const btn = (text, onclick, cls = '') => h('button', { type: 'button', onclick, class: cls }, text);
const link = (text, href, cls = 'btn') => h('a', { href, class: cls }, text);
const field = (label, value, oninput, props = {}) => h('label', {}, label, h('input', { value: value ?? '', oninput: e => oninput(e.target.value), ...props }));
const numField = (label, value, oninput, props = {}) => field(label, value, v => oninput(num(v)), { type: 'number', inputMode: 'decimal', min: 0, step: 'any', ...props });
const select = (label, options, value, onchange) => h('label', {}, label,
  h('select', { onchange: e => onchange(e.target.value) }, Object.entries(options).map(([v, t]) => h('option', { value: v, selected: v === value }, t))));
const list = values => Object.fromEntries(values.map(v => [v, v]));
const pic = () => h('img', { src: '/icon.svg', alt: 'Platzhalterbild', class: 'pic' });

const setSeconds = () => S.get('setting', 'setSeconds')?.value ?? 40;
const stepsOf = u => flatten(u.plan.blocks, setSeconds());
const logsOf = id => Object.fromEntries(S.all('set_log').filter(l => l.unit_id === id).map(l => [l.step, l]));
const durations = steps => {
  const t = totals(steps), m = s => Math.round(s / 60);
  return t.incomplete ? `Dauer unvollständig (bekannt: ${m(t.total)} min gesamt, ${m(t.training)} min Training)` : `${m(t.total)} min gesamt · ${m(t.training)} min Training`;
};
const planText = s => [s.reps && `${s.reps} Wdh`, s.weighted && s.weight != null && `${s.weight} kg`, s.seconds && clock(s.seconds) + ' min', s.meters && `${s.meters} m`,
  s.tempo && `Tempo ${s.tempo}`, s.target, s.rpe && `RPE ${s.rpe}`, s.type === 'Aufwärmsatz' && s.type].filter(Boolean).join(' · ');
const stepName = s => `${s.name}${s.side ? (s.side === 'L' ? ' · links' : ' · rechts') : ''}${s.setCount > 1 ? ` · Satz ${s.setNo}/${s.setCount}` : ''}`;

function timeline(u, showSeconds) {
  return h('div', { class: 'timeline ' + u.sport, role: 'img', ariaLabel: 'Zeitleiste der Einheit' }, stepsOf(u).map(s =>
    h('span', { class: s.rest ? 'rest' : '', style: `flex:${(s.rest ? s.seconds : s.duration) || 60} 1 0`, title: s.rest ? `Pause ${s.seconds} s` : stepName(s) },
      s.rest ? (showSeconds ? String(s.seconds) : '') : s.side || '')));
}

// ---------- Kalender ----------
let calMode = stored('tp.calMode', 'week'), calDay = today();

const entry = u => h('a', { href: '#unit/' + u.id, class: 'entry ' + u.sport },
  h('strong', {}, `${u.time} ${SPORTS[u.sport]}`.trim()), u.title ? ' · ' + u.title : '', u.status === 'done' ? ' ✓' : '');

function calendar() {
  const units = S.all('unit').sort((a, b) => (a.time || '99').localeCompare(b.time || '99'));
  const of = day => units.filter(u => u.day === day);
  const dayBox = day => h('div', { class: 'card' }, h('h2', {}, de(day)), of(day).map(entry),
    of(day).length ? null : h('span', { class: 'muted' }, 'Nichts geplant.'), link('+ Einheit', '#new/' + day));
  const shift = dir => {
    if (calMode === 'month') { const d = new Date(calDay.slice(0, 7) + '-15T12:00:00'); d.setMonth(d.getMonth() + dir); calDay = iso(d); }
    else calDay = addDays(calDay, dir * (calMode === 'week' ? 7 : 1));
    render();
  };
  const mode = m => { calMode = m; keep('tp.calMode', m); render(); };
  let body;
  if (calMode === 'day') body = dayBox(calDay);
  else if (calMode === 'week') body = h('div', { class: 'week' }, [0, 1, 2, 3, 4, 5, 6].map(i => dayBox(addDays(monday(calDay), i))));
  else {
    const start = monday(calDay.slice(0, 7) + '-01');
    body = h('div', { class: 'month' }, Array.from({ length: 42 }, (_, i) => {
      const day = addDays(start, i);
      return h('div', { class: day.slice(0, 7) === calDay.slice(0, 7) ? '' : 'other' },
        h('a', { class: 'daylink', href: '#cal', onclick: () => { calDay = day; mode('day'); } }, String(Number(day.slice(8)))), of(day).map(entry));
    }));
  }
  const open = units.filter(u => resumable(u, units, today()));
  return [
    open.map(u => link(`Fortsetzen: ${SPORTS[u.sport]} ${u.title} (${de(u.day)})`, '#train/' + u.id, 'btn pri big')),
    h('h1', {}, calMode === 'month' ? new Date(calDay + 'T12:00:00').toLocaleDateString('de-DE', { month: 'long', year: 'numeric' }) : calMode === 'week' ? 'Woche ab ' + de(monday(calDay)) : de(calDay)),
    h('div', { class: 'row card' }, [['day', 'Tag'], ['week', 'Woche'], ['month', 'Monat']].map(([m, t]) => btn(t, () => mode(m), m === calMode ? 'pri' : '')),
      btn('‹ Zurück', () => shift(-1)), btn('Heute', () => { calDay = today(); render(); }), btn('Weiter ›', () => shift(1)), link('+ Einheit', '#new/' + calDay)),
    units.length ? null : h('p', { class: 'muted' }, 'Noch keine Einheit. Mit „+ Einheit“ entsteht die erste.'),
    body,
  ];
}

// ---------- Anlegen ----------
const group = (type, children = [], extra = {}) => ({ id: uid(), kind: 'group', type, title: '', count: 1, rest: 0, children, ...extra });
const segment = name => ({ id: uid(), kind: 'segment', name, seconds: 600, meters: null, target: '' });
const startPlan = sport => ({ blocks: ENDURANCE.includes(sport)
  ? [segment(sport === 'schwimmen' ? 'Einschwimmen' : 'Einlaufen'), group('repeat', [segment('Intervall')], { count: 4, rest: 120, title: '' }), segment('Auslaufen')]
  : sport === 'kraft' ? [group('warmup'), group('main'), group('cooldown')] : [group('main')] });

function newUnit(day) {
  // Die Kennung entsteht mit dem Formular: zweimal „Speichern“ ergibt eine Einheit.
  const u = { id: uid(), day: day || today(), time: '', sport: 'kraft', title: '', goal: '', note: '', status: 'planned', deleted: false };
  return [h('h1', {}, 'Neue Einheit'), h('form', { class: 'card', onsubmit: e => {
    e.preventDefault();
    S.put('unit', { ...u, plan: startPlan(u.sport) });
    location.hash = 'edit/' + u.id;
  } },
    select('Sportart', SPORTS, u.sport, v => u.sport = v),
    field('Datum', u.day, v => u.day = v, { type: 'date', required: true }),
    field('Uhrzeit (freiwillig)', u.time, v => u.time = v, { type: 'time' }),
    field('Name (freiwillig)', '', v => u.title = v),
    field('Ziel in einem Satz (freiwillig)', '', v => u.goal = v),
    h('button', { class: 'pri' }, 'Speichern'))];
}

// ---------- Ansehen ----------
let showSeconds = false, undo = null;

function unitView(u) {
  const logs = logsOf(u.id), target = { day: u.day, time: u.time };
  const move = (day, time) => { undo = { id: u.id, day: u.day, time: u.time }; S.put('unit', { ...u, day, time }); render(); };
  const gear = [...new Set(stepsOf(u).filter(s => !s.rest && s.name && s.reps != null).map(s => s.name))];
  return [
    h('h1', {}, `${SPORTS[u.sport]}${u.title ? ' · ' + u.title : ''}`),
    h('p', {}, `${de(u.day)} ${u.time}`, u.goal ? h('br') : null, u.goal ? 'Ziel: ' + u.goal : null),
    h('p', {}, h('strong', {}, durations(stepsOf(u)))),
    h('div', { class: 'card' }, timeline(u, showSeconds), h('div', { class: 'row' }, btn(showSeconds ? 'Pausendauer ausblenden' : 'Pausendauer einblenden', () => { showSeconds = !showSeconds; render(); }))),
    h('div', { class: 'row card' }, link(Object.keys(logs).length ? 'Weitertrainieren' : 'Starten', '#train/' + u.id, 'btn pri'),
      link('Bearbeiten', '#edit/' + u.id), link('Nachtragen / Vergleichen', '#compare/' + u.id)),
    h('div', { class: 'card' }, h('h2', {}, 'Ablauf'), stepsOf(u).map(s => s.rest
      ? h('div', { class: 'muted restbox' }, `Pause ${s.seconds} s ${s.restKind} ${s.target}`)
      : h('div', {}, h('strong', {}, stepName(s)), ' ', h('span', { class: 'muted' }, `${planText(s)} ${s.path.length ? '(' + s.path.join(' › ') + ')' : ''}`)))),
    gear.length ? h('p', { class: 'muted' }, 'Übungen: ' + gear.join(', ')) : null,
    field('Notiz', u.note, () => {}, { onchange: e => S.put('unit', { ...S.get('unit', u.id), note: e.target.value }) }),
    h('div', { class: 'card' }, h('h2', {}, 'Verschieben'), h('div', { class: 'row' },
      field('Datum', u.day, v => target.day = v, { type: 'date' }), field('Uhrzeit', u.time, v => target.time = v, { type: 'time' }),
      btn('Verschieben', () => target.day && move(target.day, target.time)),
      undo?.id === u.id ? btn('Rückgängig', () => { const { day, time } = undo; undo = null; S.put('unit', { ...u, day, time }); render(); }) : null)),
    btn('Einheit löschen', () => { if (!confirm('Diese Einheit samt Ist-Werten löschen?')) return; S.put('unit', { ...u, deleted: true }); location.hash = 'cal'; }),
  ];
}

// ---------- Designer ----------
function editor(u) {
  const draftKey = 'tp.draft.' + u.id;
  const draft = stored(draftKey) ?? structuredClone({ title: u.title, goal: u.goal, blocks: u.plan.blocks });
  const change = redraw => { keep(draftKey, draft); if (redraw) render(); };
  const set = (obj, k) => v => { obj[k] = v; change(); };
  const exercises = S.all('exercise').sort((a, b) => (a.sport !== u.sport) - (b.sport !== u.sport) || a.name.localeCompare(b.name));
  const endurance = ENDURANCE.includes(u.sport), flexible = ['mobility', 'yoga'].includes(u.sport);
  const errors = h('div', {});

  const newExercise = ex => flexible
    ? { id: uid(), kind: 'hold', exId: ex.id, name: ex.name, seconds: 60, reps: 10, mode: 'Halten', sides: false, tempo: '' }
    : { id: uid(), kind: 'exercise', exId: ex.id, name: ex.name, weighted: ex.weighted, rest: 90, sets: [{ id: uid(), reps: 8, weight: ex.weighted ? 20 : null, type: 'Normal' }] };

  const adders = (children, depth) => h('div', { class: 'row' },
    endurance ? [btn('+ Abschnitt', () => { children.push(segment('Abschnitt')); change(true); }),
      btn('+ Wiederholung', () => { children.push(group('repeat', [segment('Intervall')], { count: 4, rest: 120 })); change(true); })]
      : h('label', {}, 'Übung hinzufügen', h('select', { onchange: e => { const ex = S.get('exercise', e.target.value); if (ex) { children.push(newExercise(ex)); change(true); } } },
        h('option', { value: '' }, 'wählen …'), exercises.map(x => h('option', { value: x.id }, x.name)))),
    btn('+ Pause', () => { children.push({ id: uid(), kind: 'pause', seconds: 60, restKind: 'Stehen', target: '' }); change(true); }),
    !endurance && depth < 2 ? h('label', {}, 'Block hinzufügen', h('select', { onchange: e => { const t = e.target.value; if (t) { children.push(group(t, [], t === 'superset' || t === 'circuit' ? { count: 3, rest: 90 } : {})); change(true); } } },
      h('option', { value: '' }, 'wählen …'), Object.entries(BLOCKS).filter(([k]) => k !== 'repeat').map(([k, v]) => h('option', { value: k }, v)))) : null);

  const tools = (nodes, i) => h('div', { class: 'row' },
    btn('▲', () => { if (i) [nodes[i - 1], nodes[i]] = [nodes[i], nodes[i - 1]]; change(true); }),
    btn('▼', () => { if (i < nodes.length - 1) [nodes[i + 1], nodes[i]] = [nodes[i], nodes[i + 1]]; change(true); }),
    btn('Entfernen', () => { nodes.splice(i, 1); change(true); }));

  const node = (n, nodes, i, depth) => {
    const card = (...c) => h('div', { class: 'card ' + u.sport }, c, tools(nodes, i));
    if (n.kind === 'group') return card(h('h2', {}, BLOCKS[n.type]),
      h('div', { class: 'row' }, field('Name (freiwillig)', n.title, set(n, 'title')),
        numField('Durchgänge', n.count, set(n, 'count'), { min: 1, step: 1 }), numField('Pause dazwischen (s)', n.rest, set(n, 'rest'))),
      n.children.map((c, j) => node(c, n.children, j, depth + 1)), adders(n.children, depth + 1));
    if (n.kind === 'pause') return card(h('h2', {}, 'Pause'), h('div', { class: 'row' }, numField('Dauer (s)', n.seconds, set(n, 'seconds')),
      select('Art', list(REST_KINDS), n.restKind, set(n, 'restKind')), field('Ziel (freiwillig)', n.target, set(n, 'target'))));
    if (n.kind === 'segment') return card(h('h2', {}, n.name), h('div', { class: 'row' }, field('Name', n.name, set(n, 'name')),
      numField('Dauer (min)', n.seconds ? n.seconds / 60 : null, v => { n.seconds = v ? Math.round(v * 60) : null; change(); }),
      numField('Distanz (m)', n.meters, set(n, 'meters')), field('Ziel: Pace, Zone, Watt, Gefühl', n.target, set(n, 'target'))),
      n.meters && !n.seconds ? h('span', { class: 'muted' }, 'Nur Distanz: die Zeit zählt erst nach dem Training.') : null);
    if (n.kind === 'hold') return card(h('div', { class: 'row' }, pic(), h('h2', {}, n.name)), h('div', { class: 'row' },
      select('Halten oder Bewegen', list(['Halten', 'Bewegen']), n.mode, v => { n.mode = v; change(true); }),
      n.mode === 'Bewegen' ? numField('Wiederholungen', n.reps, set(n, 'reps')) : numField('Haltedauer (s)', n.seconds, set(n, 'seconds')),
      field('Tempo / Atmung', n.tempo, set(n, 'tempo')),
      select('Seite', { '': 'beide zusammen', lr: 'links und rechts' }, n.sides ? 'lr' : '', v => { n.sides = v === 'lr'; change(); })));
    return card(h('div', { class: 'row' }, pic(), h('h2', {}, n.name)),
      n.sets.map((s, j) => h('div', { class: 'row' }, h('strong', {}, `Satz ${j + 1}`),
        numField('Wdh', s.reps, set(s, 'reps')), n.weighted ? numField('kg', s.weight, set(s, 'weight')) : null,
        numField('oder Dauer (s)', s.seconds, set(s, 'seconds')), numField('RPE', s.rpe, set(s, 'rpe'), { max: 10, step: 1 }),
        select('Art', list(SET_TYPES), s.type, set(s, 'type')),
        n.sets.length > 1 ? btn('Satz entfernen', () => { n.sets.splice(j, 1); change(true); }) : null)),
      h('div', { class: 'row' }, btn('+ Satz', () => { n.sets.push({ ...n.sets.at(-1), id: uid() }); change(true); }), numField('Pause zwischen Sätzen (s)', n.rest, set(n, 'rest'))));
  };

  const save = () => {
    const problems = validate(draft.blocks);
    if (problems.length) return errors.replaceChildren(h('div', { class: 'card error', role: 'alert' }, problems.map(p => h('div', {}, p))));
    S.put('unit', { ...S.get('unit', u.id), title: draft.title, goal: draft.goal, plan: { blocks: draft.blocks } });
    keep(draftKey, null);
    location.hash = 'unit/' + u.id;
  };
  return [
    h('h1', {}, `Designer · ${SPORTS[u.sport]} · ${de(u.day)}`),
    h('div', { class: 'card' }, h('div', { class: 'row' }, field('Name', draft.title, set(draft, 'title')), field('Ziel in einem Satz', draft.goal, set(draft, 'goal'))),
      timeline({ sport: u.sport, plan: draft }), h('strong', {}, durations(flatten(draft.blocks, setSeconds())))),
    draft.blocks.map((n, i) => node(n, draft.blocks, i, 0)),
    h('div', { class: 'card' }, adders(draft.blocks, 0)),
    errors,
    h('div', { class: 'row' }, btn('Speichern', save, 'pri'), btn('Änderungen verwerfen', () => { keep(draftKey, null); location.hash = 'unit/' + u.id; })),
  ];
}

// ---------- Training ----------
let skippedRest = null, ticker = null, wake = null;

function writeLog(u, step, values) {
  S.put('set_log', { unit_id: u.id, step: step.key, reps: null, weight: null, seconds: null, meters: null, rpe: null, skipped: false, done_at: new Date().toISOString(), ...values, ...(values.rpe != null && { rpe: values.rpe >= 1 && values.rpe <= 10 ? Math.round(values.rpe) : null }) });
}

function train(u) {
  const steps = stepsOf(u), logs = logsOf(u.id), at = nextIndex(steps, logs);
  const setStatus = status => S.put('unit', { ...S.get('unit', u.id), status });
  if (at < 0) {
    if (u.status !== 'done' && steps.some(s => !s.rest)) setStatus('done');
    return [h('h1', {}, steps.some(s => !s.rest) ? 'Alles erfasst' : 'Diese Einheit ist leer'),
      btn('Weiter zum Vergleich', () => { location.hash = 'compare/' + u.id; }, 'pri big')];
  }
  if (u.status !== 'active') setStatus('active');
  navigator.wakeLock?.request('screen').then(w => wake = w).catch(() => {});
  const step = steps[at], next = steps.slice(at + 1).find(s => !s.rest);
  const foot = h('div', { class: 'row' },
    btn('Unterbrechen', () => { setStatus('paused'); location.hash = 'cal'; }),
    btn('Beenden', () => { if (!confirm('Einheit beenden? Nicht Erfasstes bleibt leer.')) return; setStatus('done'); location.hash = 'compare/' + u.id; }));
  const progress = h('p', { class: 'muted' }, `Schritt ${steps.slice(0, at + 1).filter(s => !s.rest).length} von ${steps.filter(s => !s.rest).length} · ${step.path.join(' › ')}`);

  // Pause: ergibt sich aus dem Zeitpunkt des letzten Schritts, übersteht daher auch einen Neustart.
  const pause = steps[at - 1]?.rest ? steps[at - 1] : null;
  if (pause && skippedRest !== pause.key) {
    const last = Math.max(0, ...Object.values(logs).map(l => Date.parse(l.done_at)));
    const end = last + pause.seconds * 1000;
    if (last && end > Date.now()) {
      const left = h('div', { class: 'count' });
      const tick = () => { const s = Math.ceil((end - Date.now()) / 1000); left.textContent = clock(Math.max(0, s)); if (s <= 0) { navigator.vibrate?.(400); render(); } };
      tick(); ticker = setInterval(tick, 250);
      return [progress, h('div', { class: 'card restbox' }, h('h2', {}, `Pause ${pause.restKind} ${pause.target}`), left,
        h('p', {}, 'Danach: ', h('strong', {}, stepName(step)), ' ', planText(step))), btn('Pause beenden', () => { skippedRest = pause.key; render(); }, 'pri big'), foot];
    }
  }

  const weights = stored('tp.weight.' + u.id, {}), node = step.key.split(/[./]/)[0];
  const actual = { reps: step.reps || null, weight: step.weighted ? weights[node] ?? step.weight : null, seconds: step.seconds || null, meters: step.meters || null, rpe: null };
  const set = k => v => actual[k] = v;
  let forRest = false;
  const done = () => {
    if (forRest) keep('tp.weight.' + u.id, { ...weights, [node]: actual.weight });
    keep('tp.timer', null);
    writeLog(u, step, actual);
    render();
  };
  const skipExercise = () => {
    for (const s of steps) if (!s.rest && !logs[s.key] && s.key.split(/[./]/)[0] === node) writeLog(u, s, { skipped: true });
    render();
  };

  // Zeitschritte (Ausdauer, Halten) schalten selbst weiter; Kraftsätze werden bestätigt.
  let timer = null;
  if (step.seconds && step.setNo == null) {
    const running = stored('tp.timer');
    if (running?.key === u.id + step.key) {
      const left = h('div', { class: 'count' });
      const tick = () => { const s = Math.ceil((running.end - Date.now()) / 1000); left.textContent = clock(Math.max(0, s)); if (s <= 0) { clearInterval(ticker); navigator.vibrate?.(400); if (next?.seconds) keep('tp.auto', u.id + next.key); done(); } };
      ticker = setInterval(tick, 250); setTimeout(tick);
      timer = left;
    } else {
      const start = () => { keep('tp.auto', null); keep('tp.timer', { key: u.id + step.key, end: Date.now() + step.seconds * 1000 }); render(); };
      if (stored('tp.auto') === u.id + step.key) setTimeout(start);
      timer = btn('Zeit starten', start, 'big');
    }
  }

  return [
    progress,
    h('div', { class: 'card ' + u.sport }, h('div', { class: 'row' }, step.reps != null ? pic() : null, h('div', { class: 'now' }, stepName(step))),
      h('div', {}, 'Plan: ' + (planText(step) || 'ohne Vorgabe')), step.mode ? h('div', {}, step.mode) : null, timer,
      h('div', { class: 'row' },
        step.reps ? numField('Ist: Wdh', actual.reps, set('reps')) : null,
        step.weighted ? numField('Ist: kg', actual.weight, set('weight')) : null,
        step.meters ? numField('Ist: Distanz (m)', actual.meters, set('meters')) : null,
        step.seconds || step.meters ? numField('Ist: Zeit (s)', actual.seconds, set('seconds')) : null,
        numField('RPE (freiwillig)', null, set('rpe'), { max: 10, step: 1 })),
      step.weighted && step.setNo < step.setCount ? h('label', { class: 'row' }, h('input', { type: 'checkbox', onchange: e => forRest = e.target.checked }), 'Gewicht für alle weiteren Sätze dieser Übung') : null),
    btn('Fertig', done, 'pri big'),
    h('p', { class: 'muted' }, next ? `Danach: ${stepName(next)} · ${planText(next)}` : 'Letzter Schritt.'),
    h('div', { class: 'row' }, btn('Schritt überspringen', () => { writeLog(u, step, { skipped: true }); keep('tp.timer', null); render(); }), steps.filter(s => !s.rest && !logs[s.key] && s.key.split(/[./]/)[0] === node).length > 1 ? btn('Übung überspringen', skipExercise) : null),
    foot,
  ];
}

// ---------- Nachtragen und Vergleichen ----------
function compare(u) {
  const logs = logsOf(u.id);
  const row = s => {
    const log = logs[s.key];
    const actual = { reps: log?.reps ?? null, weight: log?.weight ?? null, seconds: log?.seconds ?? null, meters: log?.meters ?? null, rpe: log?.rpe ?? null };
    const set = k => v => actual[k] = v;
    const state = h('span', { class: 'muted' }, log ? (log.skipped ? 'übersprungen' : 'erfasst') : 'nicht erfasst');
    const saveRow = () => { writeLog(u, s, { ...actual, done_at: logs[s.key]?.done_at ?? new Date(u.day + 'T12:00:00').toISOString() }); Object.assign(logs, logsOf(u.id)); state.textContent = 'erfasst'; };
    return h('div', { class: 'card ' + u.sport }, h('div', {}, h('strong', {}, stepName(s)), h('div', {}, 'Plan: ' + planText(s)), state),
      h('div', { class: 'row' },
        s.reps != null ? numField('Ist: Wdh', actual.reps, set('reps')) : null, s.weighted ? numField('Ist: kg', actual.weight, set('weight')) : null,
        s.reps == null || s.seconds ? numField('Ist: Zeit (s)', actual.seconds, set('seconds')) : null, s.meters ? numField('Ist: m', actual.meters, set('meters')) : null,
        numField('RPE', actual.rpe, set('rpe'), { max: 10, step: 1 }), btn('Übernehmen', saveRow)));
  };
  return [h('h1', {}, `Vergleich · ${SPORTS[u.sport]} · ${de(u.day)}`),
    h('div', { class: 'row' }, link('Zur Einheit', '#unit/' + u.id), u.status !== 'done' ? btn('Als erledigt markieren', () => { S.put('unit', { ...u, status: 'done' }); render(); }, 'pri') : null),
    h('div', { class: 'compare' }, stepsOf(u).filter(s => !s.rest).map(row))];
}

// ---------- Übungen ----------
let search = '';
function exercises() {
  const fresh = { id: uid(), name: '', sport: 'kraft', weighted: false, base_id: null, deleted: false };
  const all = S.all('exercise').sort((a, b) => a.name.localeCompare(b.name));
  const results = h('div', {});
  const show = () => results.replaceChildren(...all.filter(x => x.name.toLowerCase().includes(search.toLowerCase())).map(x =>
    h('div', { class: 'card row ' + x.sport }, pic(), h('div', {}, h('strong', {}, x.name), h('div', { class: 'muted' },
      [SPORTS[x.sport], x.weighted ? 'mit Gewicht' : 'ohne Gewicht', x.base_id && 'Variante von ' + (S.get('exercise', x.base_id)?.name ?? '?')].filter(Boolean).join(' · '))),
      btn('Löschen', () => { if (!confirm(`„${x.name}“ aus der Liste löschen?`)) return; S.put('exercise', { ...x, deleted: true }); render(); }))));
  show();
  return [h('h1', {}, 'Übungen'),
    h('form', { class: 'card', onsubmit: e => { e.preventDefault(); if (!fresh.name.trim()) return; S.put('exercise', { ...fresh, name: fresh.name.trim() }); render(); } },
      h('h2', {}, 'Eigene Übung'), h('div', { class: 'row' }, field('Name', '', v => fresh.name = v, { required: true }),
        select('Sportart', SPORTS, fresh.sport, v => fresh.sport = v), select('Gewicht', { '': 'ohne', 1: 'mit' }, '', v => fresh.weighted = !!v),
        select('Variante von (freiwillig)', { '': '–', ...Object.fromEntries(all.map(x => [x.id, x.name])) }, '', v => fresh.base_id = v || null),
        h('button', { class: 'pri' }, 'Speichern'))),
    field('Suchen', search, v => { search = v; show(); }, { type: 'search' }), results];
}

// ---------- Einstellungen ----------
function settings() {
  let key = S.token;
  const note = h('p', { role: 'status' });
  const run = fn => async () => { try { await fn(); note.textContent = 'Erledigt.'; } catch (e) { note.textContent = 'Fehlgeschlagen: ' + e.message; } };
  const download = async () => {
    const url = URL.createObjectURL(new Blob([JSON.stringify(await S.exportData(), null, 1)], { type: 'application/json' }));
    h('a', { href: url, download: `trainingsplaner-${today()}.json` }).click();
    URL.revokeObjectURL(url);
  };
  return [h('h1', {}, 'Einstellungen'),
    h('div', { class: 'card' }, h('h2', {}, 'Zugang'), field('Zugangsschlüssel (APP_TOKEN des Servers)', key, v => key = v, { type: 'password', autocomplete: 'current-password' }),
      btn('Verbinden', async () => { await S.setToken(key.trim()); render(); }, 'pri')),
    h('div', { class: 'card' }, h('h2', {}, 'Dauer'), numField('Zeit je Kraftsatz (s)', setSeconds(), () => {}, { onchange: e => { const v = num(e.target.value); if (v > 0) S.put('setting', { key: 'setSeconds', value: v }); } })),
    h('div', { class: 'card' }, h('h2', {}, 'Daten'), h('p', { class: 'muted' }, 'Export, Wiederherstellen und Löschen brauchen Netz.'), h('div', { class: 'row' },
      btn('Alle Daten exportieren', run(download)),
      h('label', {}, 'Aus Datei wiederherstellen', h('input', { type: 'file', accept: '.json,application/json', onchange: e => {
        const file = e.target.files[0];
        if (file && confirm('Alle Daten auf dem Server durch die Datei ersetzen?')) run(async () => {
          const data = JSON.parse(await file.text());
          if (!Array.isArray(data.unit)) throw new Error('Das ist keine Sicherung dieser App.');
          await S.replaceAll(data);
        })();
      } })),
      btn('Alle Daten löschen', () => confirm('Wirklich alle Einheiten, Ist-Werte und eigenen Übungen endgültig löschen?') && run(() => S.replaceAll(null))())), note)];
}

// ---------- Rahmen ----------
function render() {
  clearInterval(ticker);
  const [route, arg] = location.hash.slice(1).split('/');
  if (route !== 'train') { wake?.release().catch(() => {}); wake = null; }
  const unit = arg && S.get('unit', arg);
  const needsUnit = { unit: unitView, edit: editor, train, compare }[route];
  let content;
  if (!S.token) content = settings();
  else if (needsUnit) content = unit && !unit.deleted ? needsUnit(unit) : [h('p', {}, 'Einheit nicht gefunden.'), link('Zum Kalender', '#cal')];
  else content = ({ new: () => newUnit(arg), ex: exercises, settings }[route] ?? calendar)();
  view.replaceChildren(...[content].flat(Infinity).filter(Boolean));
  banner();
}

function banner() {
  document.getElementById('status').textContent = S.pending() ? `${S.status || 'wird gesendet'} (${S.pending()} offen)` : S.status;
  document.getElementById('banner').replaceChildren(...S.conflicts().map(([key, c]) => h('div', { class: 'card error', role: 'alert' },
    h('strong', {}, c.theirs ? 'Auf beiden Geräten geändert' : 'Konnte nicht gespeichert werden: ' + c.error),
    h('div', { class: 'muted' }, c.mine.title || c.mine.name || c.mine.step || c.mine.key || c.mine.day),
    h('div', { class: 'row' }, c.theirs ? btn('Meine Fassung nehmen', () => S.resolve(key, true)) : null, btn(c.theirs ? 'Server-Fassung behalten' : 'Verwerfen', () => S.resolve(key, false))))));
}

// Während jemand tippt, nicht neu zeichnen.
S.onChange(what => what === 'data' && !view.contains(document.activeElement?.closest('input,select,textarea')) ? render() : banner());
addEventListener('hashchange', () => { render(); scrollTo(0, 0); });
addEventListener('online', S.sync);
addEventListener('visibilitychange', () => { if (!document.hidden) S.sync(); });
navigator.serviceWorker?.register('/sw.js').catch(() => {});
render();
S.sync();
