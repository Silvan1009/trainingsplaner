import test from 'node:test';
import assert from 'node:assert/strict';
import { flatten, totals, validate, nextIndex, resumable, monday, addDays } from '../public/logic.js';

const set = (id, extra = {}) => ({ id, reps: 8, weight: 80, ...extra });
const squat = { id: 'a', kind: 'exercise', name: 'Kniebeuge', weighted: true, rest: 120, sets: [set('1'), set('2'), set('3')] };

test('Sätze mit Pausen: Gesamtdauer und Trainingszeit (A-21, A-75)', () => {
  const steps = flatten([squat], 40);
  assert.deepEqual(steps.map(s => !!s.rest), [false, true, false, true, false]);
  assert.deepEqual(totals(steps), { total: 360, training: 120, incomplete: false });
});

test('verschachtelte Wiederholungen: keine Pause nach der letzten, eindeutige Schlüssel', () => {
  const run = { id: 's', kind: 'segment', name: '200 m', meters: 200 };
  const inner = { id: 'i', kind: 'group', type: 'repeat', count: 5, rest: 60, children: [run] };
  const steps = flatten([{ id: 'o', kind: 'group', type: 'repeat', count: 2, rest: 180, children: [inner] }]);
  assert.equal(steps.filter(s => !s.rest).length, 10);
  assert.equal(steps.filter(s => s.rest).length, 9);
  assert.equal(new Set(steps.map(s => s.key)).size, steps.length);
  assert.equal(totals(steps).incomplete, true);
});

test('links und rechts getrennt; geplantes Gehen zählt als Training (A-57)', () => {
  const hold = { id: 'h', kind: 'hold', name: '90/90', seconds: 45, sides: true, mode: 'Halten' };
  assert.deepEqual(flatten([hold]).map(s => s.side), ['L', 'R']);
  const walk = { id: 'w', kind: 'segment', name: 'Gehen', seconds: 300 };
  assert.equal(totals(flatten([walk])).training, 300);
});

test('nicht speicherbar: 0 Wiederholungen, Abschnitt ohne Dauer und Distanz, Pause ohne Dauer', () => {
  const bad = [{ ...squat, sets: [set('1', { reps: 0 })] }, { id: 's', kind: 'segment', name: 'Lauf' }, { id: 'p', kind: 'pause' }];
  assert.equal(validate(bad).length, 3);
  assert.equal(validate([squat]).length, 0);
});

test('Fortsetzen: erster offene Schritt; Frist bis zum nächsten Termin derselben Sportart (A-78)', () => {
  const steps = flatten([squat]);
  assert.equal(nextIndex(steps, {}), 0);
  assert.equal(nextIndex(steps, { 'a/1': {} }), 2);
  assert.equal(nextIndex(steps, { 'a/1': {}, 'a/2': {}, 'a/3': {} }), -1);
  const unit = { id: 'u', sport: 'kraft', day: '2026-01-01', time: '', status: 'paused' };
  assert.equal(resumable(unit, [unit], '2027-01-01'), true);
  const later = { ...unit, id: 'v', day: '2026-01-04', status: 'planned' };
  assert.equal(resumable(unit, [unit, later], '2026-01-03'), true);
  assert.equal(resumable(unit, [unit, later], '2026-01-04'), false);
});

test('Wochenbeginn Montag, auch über die Zeitumstellung', () => {
  assert.equal(monday('2026-03-29'), '2026-03-23');
  assert.equal(addDays('2026-03-28', 2), '2026-03-30');
});
