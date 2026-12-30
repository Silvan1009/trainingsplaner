// Reine Regeln, ohne DOM. Läuft im Browser und in den Tests.
export const SPORTS = { kraft: 'Kraft', lauf: 'Lauf', rad: 'Rad', schwimmen: 'Schwimmen', mobility: 'Mobility/Dehnen', yoga: 'Yoga/Yin' };
export const ENDURANCE = ['lauf', 'rad', 'schwimmen'];
export const BLOCKS = { warmup: 'Warm-up', main: 'Hauptteil', cooldown: 'Cool-down', superset: 'Superset', circuit: 'Zirkel', repeat: 'Intervalle' };
export const REST_KINDS = ['Stehen', 'Gehen', 'Traben', 'Rollen'];
export const SET_TYPES = ['Normal', 'Aufwärmsatz'];

/**
 * Baum -> Ablauf. Knoten: group {type,title,count,rest,children}, exercise {name,sets,rest},
 * segment {name,seconds,meters,target}, hold {name,seconds,reps,sides,mode,tempo}, pause {seconds,restKind,target}.
 * count/rest einer Gruppe: Wiederholungen und Pause dazwischen (nicht nach der letzten).
 */
export function flatten(nodes, setSeconds = 40, path = [], suffix = '') {
  const out = [];
  const rest = (seconds, key, node) => {
    if (seconds > 0) out.push({ rest: true, key, seconds, restKind: node?.restKind ?? '', target: node?.target ?? '', path });
  };
  for (const n of nodes) {
    if (n.kind === 'group') {
      const count = n.count || 1;
      const label = n.title || BLOCKS[n.type];
      for (let i = 0; i < count; i++) {
        out.push(...flatten(n.children, setSeconds, [...path, count > 1 ? `${label} ${i + 1}/${count}` : label], `${suffix}.${i}`));
        if (i < count - 1) rest(n.rest, `${n.id}${suffix}.${i}r`);
      }
    } else if (n.kind === 'pause') rest(n.seconds, n.id + suffix, n);
    else if (n.kind === 'exercise') n.sets.forEach((s, i) => {
      out.push({ key: `${n.id}/${s.id}${suffix}`, name: n.name, weighted: n.weighted, reps: s.reps, weight: s.weight, rpe: s.rpe, type: s.type,
        setNo: i + 1, setCount: n.sets.length, duration: s.seconds || setSeconds, path });
      if (i < n.sets.length - 1) rest(n.rest, `${n.id}/${s.id}${suffix}r`);
    });
    else if (n.kind === 'segment') out.push({ key: n.id + suffix, name: n.name, seconds: n.seconds, meters: n.meters, target: n.target,
      duration: n.seconds || 0, unknown: !n.seconds, path });
    else for (const side of n.sides ? ['L', 'R'] : ['']) out.push({ key: n.id + suffix + side, name: n.name, side, mode: n.mode, tempo: n.tempo,
      seconds: n.mode === 'Bewegen' ? 0 : n.seconds, reps: n.mode === 'Bewegen' ? n.reps : 0,
      duration: n.mode === 'Bewegen' ? setSeconds : n.seconds, path });
  }
  return out;
}

/** A-21, A-57, A-75: Gesamtdauer und Trainingszeit in Sekunden; incomplete bei reiner Distanz. */
export function totals(steps) {
  let total = 0, training = 0, incomplete = false;
  for (const s of steps) {
    if (s.rest) total += s.seconds;
    else { total += s.duration; training += s.duration; incomplete ||= !!s.unknown; }
  }
  return { total, training, incomplete };
}

/** Fehler als Sätze; leer heißt speicherbar. */
export function validate(nodes, errors = []) {
  for (const n of nodes) {
    if (n.kind === 'group') {
      if (!(n.count >= 1)) errors.push(`${n.title || BLOCKS[n.type]}: mindestens 1 Durchgang.`);
      validate(n.children, errors);
    } else if (n.kind === 'exercise') {
      if (!n.sets.length) errors.push(`${n.name}: mindestens ein Satz.`);
      if (n.sets.some(s => !(s.reps >= 1) && !(s.seconds >= 1))) errors.push(`${n.name}: Wiederholungen oder Dauer angeben, 0 geht nicht.`);
    } else if (n.kind === 'segment' && !(n.seconds > 0) && !(n.meters > 0)) errors.push(`${n.name}: Dauer oder Distanz angeben.`);
    else if (n.kind === 'pause' && !(n.seconds > 0)) errors.push('Pause: Dauer angeben.');
    else if (n.kind === 'hold' && !(n.mode === 'Bewegen' ? n.reps >= 1 : n.seconds >= 1)) errors.push(`${n.name}: Dauer oder Wiederholungen angeben.`);
  }
  return errors;
}

/** Erster Schritt ohne Ist-Wert; -1, wenn alles erfasst ist. Pausen zählen nicht. */
export const nextIndex = (steps, logs) => steps.findIndex(s => !s.rest && !logs[s.key]);

/** A-78: fortsetzbar bis zum nächsten Termin derselben Sportart, ohne Folgetermin offen. */
export function resumable(unit, units, today) {
  if (unit.deleted || !['active', 'paused'].includes(unit.status)) return false;
  const next = units.filter(u => !u.deleted && u.id !== unit.id && u.sport === unit.sport && u.day + u.time > unit.day + unit.time)
    .map(u => u.day).sort()[0];
  return !next || today < next;
}

export const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export const addDays = (day, n) => { const d = new Date(day + 'T12:00:00'); d.setDate(d.getDate() + n); return iso(d); };
export const monday = day => addDays(day, -((new Date(day + 'T12:00:00').getDay() + 6) % 7));
export const clock = sec => `${Math.floor(sec / 60)}:${String(Math.round(sec % 60)).padStart(2, '0')}`;
