import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { sortManagers, researchKey } from './sort-managers.mjs';

const row = (id, sourceRow) => ({ id, name: id, sourceRow });
const ids = (list) => list.map((m) => m.id);

test('research order sorts numbered rows ascending', () => {
  assert.deepEqual(ids(sortManagers([row('c', 3), row('a', 1), row('b', 2)], 'source')), ['a', 'b', 'c']);
});

test('a non-numeric sourceRow sorts after numbered rows and keeps its input position', () => {
  // The two Korean fund records carry a text sourceRow. The old comparator
  // subtracted sourceRow, which is NaN for these, so the sort silently did
  // nothing and the records landed wherever the engine left them.
  const input = [row('text-1', 'DART filing 2026-10-22'), row('ten', 10), row('text-2', 'DART filing 2026-06-23'), row('nine', 9)];
  assert.deepEqual(ids(sortManagers(input, 'source')), ['nine', 'ten', 'text-1', 'text-2']);
  assert.equal(researchKey(row('x', 'DART filing')), Number.POSITIVE_INFINITY);
});

test('research order is stable for rows with the same sourceRow', () => {
  const input = [row('first', 7), row('second', 7), row('third', 6)];
  assert.deepEqual(ids(sortManagers(input, 'source')), ['third', 'first', 'second']);
});

test('name order sorts alphabetically and keeps input order for equal names', () => {
  const input = [
    { id: 'zeta', name: 'Zeta Capital', sourceRow: 1 },
    { id: 'alpha-1', name: 'Alpha Partners', sourceRow: 9 },
    { id: 'alpha-2', name: 'Alpha Partners', sourceRow: 2 },
  ];
  assert.deepEqual(ids(sortManagers(input, 'name')), ['alpha-1', 'alpha-2', 'zeta']);
});

test('sorting does not mutate the input list', () => {
  const input = [row('c', 3), row('a', 1)];
  sortManagers(input, 'source');
  assert.deepEqual(ids(input), ['c', 'a']);
});

test('the shipped data sorts every record into a defined position', () => {
  const data = JSON.parse(readFileSync(new URL('../data/managers.json', import.meta.url), 'utf8'));
  const sorted = sortManagers(data.managers, 'source');
  assert.equal(sorted.length, data.managers.length);
  const keys = sorted.map(researchKey);
  for (let i = 1; i < keys.length; i += 1) assert.ok(keys[i - 1] <= keys[i], `out of order at ${i}`);
  const numbered = sorted.filter((m) => Number.isFinite(Number(m.sourceRow))).length;
  assert.equal(numbered, data.managers.length, 'every shipped record carries a numeric sourceRow');
});
