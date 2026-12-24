/** Tests the two output formats on a short Toyland run with one change. */
import { expect, test } from 'vitest';
import { loadScenario } from '../sim/loadScenario.ts';
import { toRunCsv, toRunJson } from './output.ts';
import { playRun } from '../sim/playRun.ts';
import { readScenarioFolder } from './readFolder.ts';

const { data } = loadScenario(readScenarioFolder('data/toyland'));
// The cheese tax starts at 20 and is raised in turn 2.
const state = playRun(data, 1, [[], [{ policy: 'cheese_tax', to: 21 }]], 3);

test('the CSV has a row per turn and shows a change from the turn it is made', () => {
  const lines = toRunCsv(data, state).split('\n');
  expect(lines.pop()).toBe('');
  const [header, ...rows] = lines.map((line) => line.split(','));
  expect(header!.slice(0, 3)).toEqual(['turn', 'capital', 'vote_share']);
  expect(rows).toHaveLength(4);
  for (const row of rows) expect(row).toHaveLength(header!.length);
  const tax = header!.indexOf('cheese_tax');
  expect(rows.map((row) => row[tax])).toEqual(['20', '20', '21', '21']);
});

test('the JSON holds the same run, with lists parallel to the ID lists', () => {
  const run = JSON.parse(toRunJson(data, state, []));
  expect(run.turns).toHaveLength(4);
  expect(run.turns[3].values).toHaveLength(run.variables.length);
  expect(data.paths.map(({ id }) => id)).toContain(run.path);
  // Toyland's debt is not worn away; turn 0 has no opening debt to wear away.
  expect(run.turns.map((turn: { debtErosion: number | null }) => turn.debtErosion)).toEqual([
    null,
    0,
    0,
    0,
  ]);
  const lastRow = toRunCsv(data, state).trimEnd().split('\n').at(-1)!.split(',');
  expect(lastRow[2]).toBe(String(run.turns[3].voteShare));
});

test("the JSON says how much of Hungary's debt rising prices wore away in a turn", () => {
  const { data: hungary } = loadScenario(readScenarioFolder('data/hungary'));
  const [start, played] = JSON.parse(toRunJson(hungary, playRun(hungary, 1, [], 1), [])).turns;
  const { debt, debtErodedBy } = hungary.budget;
  // Per year: this turn's inflation on the debt the turn opened with.
  const expected = (played.values[debtErodedBy!] / 100) * start.values[debt];
  expect(expected).toBeGreaterThan(0);
  expect(played.debtErosion).toBeCloseTo(expected, 9);
});

test('a value that is not finite is refused, naming the turn and the column', () => {
  const broken = structuredClone(state);
  broken.history[2]!.values[0] = NaN;
  const message = `Turn 2, column "${data.variables[0]!.id}"`;
  expect(() => toRunCsv(data, broken)).toThrow(message);
  expect(() => toRunJson(data, broken, [])).toThrow(message);
});

test('a refused change says which turn it was in', () => {
  const actions = [[], [{ policy: 'cheese_tax', to: 30 }]];
  expect(() => playRun(data, 1, actions, 2)).toThrow(/^Turn 2: .*political capital/);
});
