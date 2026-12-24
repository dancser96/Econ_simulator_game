/** Tests playing Toyland: a whole term, the seed, and the player's changes. */
import { expect, test } from 'vitest';
import { readScenarioFolder } from '../runner/readFolder.ts';
import { advanceTurn, isOver, startGame } from './game.ts';
import { loadScenario } from './loadScenario.ts';
import type { GameState } from './model.ts';

const files = readScenarioFolder('data/toyland');
const { data } = loadScenario(files);

/** Reads one variable's value at the end of a turn; Toyland's variables never change places. */
function readValue(state: GameState, turn: number, id: string): number {
  return state.history[turn]!.values[data.variables.findIndex((variable) => variable.id === id)]!;
}

/** Plays a whole term without changing any policy. */
function playIdle(seed: number): GameState {
  let state = startGame(data, seed);
  while (!isOver(data, state)) state = advanceTurn(data, state, []);
  return state;
}

test('a term runs to the election and no further', () => {
  const end = playIdle(1);
  expect(end.history.map(({ turn }) => turn)).toEqual([...Array(data.termTurns + 1).keys()]);
  expect(end.actions).toHaveLength(data.termTurns);
  expect(() => advanceTurn(data, end, [])).toThrow('The game is over');
});

// Every figure here was worked out by hand from the data files. Each one is wrong as soon as one step
// of the turn reads the wrong turn, the old policy places or the wrong slot, which a test that only
// plays a term through would not notice.
test('two turns match the hand arithmetic', () => {
  // The debt panic is moved down to 70.1, so that it switches on in turn 1.
  const situations = files['situations.yaml']!;
  const edited = situations.replace('on_above: 85, off_below: 80', 'on_above: 70.1, off_below: 60');
  expect(edited).not.toBe(situations);
  const early = loadScenario({ ...files, 'situations.yaml': edited }).data;

  const start = startGame(early, 1);
  expect(early.paths[start.path]!.id).toBe('calm');
  const first = advanceTurn(early, start, [{ policy: 'bridge_repairs', to: 55 }]);
  const state = advanceTurn(early, first, []);

  expect(readValue(state, 0, 'approval_goatherds')).toBeCloseTo(45.93333, 5);

  // A quarter of the tax rise from 18 to 20 arrives: 0.8 - 0.2 * (0.5² - 0.4²) / 4.
  expect(readValue(state, 1, 'cheese_tax_share')).toBeCloseTo(0.7955, 7);
  // Weather up 0.25 of a range of 25, repairs down 5 of 80: 1000 + 250 * 0.01 - 12 * 0.0625.
  expect(readValue(state, 1, 'harvest')).toBeCloseTo(1001.75, 7);
  expect(readValue(state, 1, 'cheese_sales')).toBeCloseTo(498.875, 7);
  // The tax, 0.2 * 0.7955 * 498.875 = 79.3710125, plus other revenue, 320 * 1001.75 / 1000.
  expect(readValue(state, 1, 'revenue')).toBeCloseTo(399.9310125, 7);
  // Repairs 55, festival 30 and other spending 300, times a quarter of the 1.5% yearly trend.
  expect(readValue(state, 1, 'spending')).toBeCloseTo(385 * 1.00375, 7);
  expect(readValue(state, 1, 'interest')).toBeCloseTo(28, 7);
  expect(readValue(state, 1, 'balance')).toBeCloseTo(-14.5127375, 7);
  // 700 + 14.5127375 / 4: a turn is a quarter of a year.
  expect(readValue(state, 1, 'debt')).toBeCloseTo(703.628184, 6);
  expect(readValue(state, 1, 'debt_share')).toBeCloseTo(70.239899, 6);
  expect(readValue(state, 1, 'balance_share')).toBeCloseTo(-1.448738, 6);
  expect(readValue(state, 1, 'weather_growth')).toBeCloseTo(1, 7);
  expect(state.history[1]!.voteShare).toBeCloseTo(0.47893943, 8);
  expect(state.history[1]!.capital).toBe(4 - 2 + 4);

  const panic = early.situations.findIndex(({ id }) => id === 'debt_panic');
  expect(state.history.map(({ situationsOn }) => situationsOn[panic])).toEqual([false, true, true]);

  // Both rows read turn 1. The debt share: 3 * (70.239899 - 70) / 100, a quarter of it so far.
  // The panic: 1.5 * (half at once + half of the other half). 4 + 0.001799 + 1.125.
  expect(readValue(state, 2, 'loan_rate')).toBeCloseTo(5.126799, 6);
  // 5.126799% of the 703.628184 owed at the end of turn 1.
  expect(readValue(state, 2, 'interest')).toBeCloseTo(36.073604, 6);
});

test('derived figures belong to their own turn', () => {
  // In year one growth is 1% on every turn, so a figure from the wrong turn would not show there.
  const hailstorm = playIdle(2);
  expect(readValue(hailstorm, 7, 'weather_growth')).toBeCloseTo(-1.556, 3);
  expect(readValue(hailstorm, 8, 'weather_growth')).toBeCloseTo(-2.4, 7);
});

test('a turn leaves the state it was given unchanged', () => {
  const start = startGame(data, 1);
  const before = structuredClone(start);
  advanceTurn(data, start, [{ policy: 'cheese_tax', to: 21 }]);
  expect(start).toEqual(before);
});

test('another seed can draw another path, which gives a different game', () => {
  const first = playIdle(1);
  const other = playIdle(2);
  expect(other.path).not.toBe(first.path);
  expect(other.history.at(-1)!.values).not.toEqual(first.history.at(-1)!.values);
});

test('a change moves the policy, costs capital and is recorded', () => {
  const start = startGame(data, 1);
  const changes = [{ policy: 'cheese_tax', to: 21 }];
  const { history, actions } = advanceTurn(data, start, changes);
  const [before, after] = [history[0]!, history[1]!];
  expect(after.places).toEqual([before.places[0]! + 1, ...before.places.slice(1)]);
  // Half a unit of 2 points at a price of 3: 3 * 0.5 * 1.5 / 2 = 1.125, rounded up to 2.
  expect(after.capital).toBe(before.capital - 2 + data.capital.perTurn);
  expect(actions).toEqual([[{ policy: 'cheese_tax', to: 21 }]]);
  // The record is the game's own: a caller may reuse its change objects.
  changes[0]!.to = 25;
  expect(actions).toEqual([[{ policy: 'cheese_tax', to: 21 }]]);
});

test('a change the player cannot pay for is refused', () => {
  const start = startGame(data, 1);
  expect(() => advanceTurn(data, start, [{ policy: 'cheese_tax', to: 30 }])).toThrow(
    'political capital',
  );
});
