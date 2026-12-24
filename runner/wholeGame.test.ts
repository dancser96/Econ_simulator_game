/** Plays whole games of Toyland and checks the rules that must hold on every turn. */
import { expect, test } from 'vitest';
import { advanceTurn } from '../sim/game.ts';
import { loadScenario } from '../sim/loadScenario.ts';
import type { GameData, GameState, TurnRecord } from '../sim/model.ts';
import { playRun } from '../sim/playRun.ts';
import { findSeed } from './findSeed.ts';
import { readScenarioFolder } from './readFolder.ts';
import { changes, data } from './testScenario.ts';

/** How far two sums of the same figures may differ through floating-point rounding. */
const TOLERANCE = 1e-9;

const files = readScenarioFolder('data/toyland');
const pathIds = data.paths.map(({ id }) => id);

/** Plays a whole term on one path; without changes, the player does nothing. */
function playTerm(pathId: string, actions = changes, from = data): GameState {
  return playRun(from, findSeed(data, pathId), actions, from.termTurns);
}

/** Fails with the message unless the two figures agree to within the tolerance. */
function expectClose(actual: number, expected: number, message: string): void {
  const difference = Math.abs(actual - expected);
  expect(difference, `${message}: ${actual}, expected ${expected}`).toBeLessThanOrEqual(TOLERANCE);
}

/** Checks that every ordinary and external variable is inside its range. */
function checkRanges(from: GameData, { turn, values }: TurnRecord): void {
  for (const [index, variable] of from.variables.entries()) {
    if (variable.kind !== 'ordinary' && variable.kind !== 'external') continue;
    const message = `Turn ${turn}, ${variable.id} is outside ${variable.min} to ${variable.max}`;
    expect(values[index]!, message).toBeGreaterThanOrEqual(variable.min);
    expect(values[index]!, message).toBeLessThanOrEqual(variable.max);
  }
}

/** Checks that every ordinary variable is its start plus what the effect rows added this turn. */
function checkSums(from: GameData, { turn, values, contributions }: TurnRecord): void {
  for (const [index, variable] of from.variables.entries()) {
    if (variable.kind !== 'ordinary') continue;
    let sum = from.startValues[index]!;
    for (const [row, effect] of from.effects.entries()) {
      if (effect.target === index) sum += contributions[row]!;
    }
    const { min, max } = variable;
    const expected = Math.min(max, Math.max(min, sum));
    expectClose(values[index]!, expected, `Turn ${turn}, ${variable.id} is not start plus effects`);
  }
}

/** Checks the debt, the balance and the interest of one played turn against the turn before. */
function checkMoney(from: GameData, before: TurnRecord, after: TurnRecord): void {
  const { revenue, spending, interest, balance, debt, interestRate, debtErodedBy } = from.budget;
  const now = after.values;
  const openingDebt = before.values[debt]!;
  const name = `Turn ${after.turn}`;
  const erosion = debtErodedBy === null ? 0 : (openingDebt * now[debtErodedBy]!) / 100;
  const closingDebt = openingDebt - (now[balance]! + erosion) / from.turnsPerYear;
  expectClose(now[debt]!, closingDebt, `${name}, debt`);
  const leftOver = now[revenue]! - now[spending]! - now[interest]!;
  expectClose(now[balance]!, leftOver, `${name}, balance`);
  expectClose(now[interest]!, (openingDebt * now[interestRate]!) / 100, `${name}, interest`);
}

/** Checks capital and the vote estimate, and that no figure of the turn is NaN or infinite. */
function checkPlayer(from: GameData, record: TurnRecord): void {
  const { turn, capital, voteShare } = record;
  expect(capital, `Turn ${turn}, capital below 0`).toBeGreaterThanOrEqual(0);
  expect(capital, `Turn ${turn}, capital above the cap`).toBeLessThanOrEqual(from.capital.cap);
  expect(voteShare, `Turn ${turn}, vote share below 0`).toBeGreaterThanOrEqual(0);
  expect(voteShare, `Turn ${turn}, vote share above 1`).toBeLessThanOrEqual(1);
  for (const [index, value] of record.values.entries()) {
    const message = `Turn ${turn}, ${from.variables[index]!.id} is ${value}, not a finite number`;
    expect(value, message).toSatisfy(Number.isFinite);
  }
  for (const [row, value] of record.contributions.entries()) {
    const message = `Turn ${turn}, effect row ${row + 1} is ${value}, not a finite number`;
    expect(value, message).toSatisfy(Number.isFinite);
  }
}

/** Checks every rule that must hold on every turn of a finished game. */
function checkRules(from: GameData, state: GameState): void {
  expect(state.history, 'one record per turn, and turn 0').toHaveLength(from.termTurns + 1);
  for (const [turn, record] of state.history.entries()) {
    checkRanges(from, record);
    checkSums(from, record);
    checkPlayer(from, record);
    if (turn > 0) checkMoney(from, state.history[turn - 1]!, record);
  }
}

test.each(pathIds)('the rules hold on every turn of the %s path, doing nothing', (pathId) => {
  checkRules(data, playTerm(pathId, []));
});

test.each(pathIds)('the rules hold on every turn of the %s path, with changes', (pathId) => {
  checkRules(data, playTerm(pathId));
});

test('the same seed and changes give the same game', () => {
  expect(playTerm('hailstorm')).toStrictEqual(playTerm('hailstorm'));
});

test('the first year is the same on every path', () => {
  // The player must not be able to tell from the first year which path was drawn.
  const firstYears = pathIds.map((id) => playTerm(id, []).history.slice(0, data.turnsPerYear + 1));
  for (const [i, year] of firstYears.entries()) {
    expect(year, `path ${pathIds[i]} against ${pathIds[0]}`).toStrictEqual(firstYears[0]);
  }
});

test('growth that touches zero and no lower never starts the slump', () => {
  // The slump switches on below 0. The drizzle path's growth falls to exactly 0, so floating-point
  // dust of -1e-15 would start a slump the scenario does not have: no tolerance here.
  const growth = data.variables.findIndex(({ id }) => id === 'weather_growth');
  const slump = data.situations.findIndex(({ id }) => id === 'long_drizzle');
  const { history } = playTerm('drizzle', []);
  for (const { turn, values, situationsOn } of history) {
    expect(values[growth]!, `Turn ${turn}, weather_growth`).toBeGreaterThanOrEqual(0);
    expect(situationsOn[slump], `Turn ${turn}, long_drizzle is on`).toBe(false);
  }
  const lowest = Math.min(...history.map(({ values }) => values[growth]!));
  expect(lowest, 'the path no longer touches zero, so this test proves nothing').toBe(0);
});

test('a game saved halfway and loaded plays on to the same end', () => {
  const half = data.termTurns / 2;
  const saved = playRun(data, findSeed(data, 'hailstorm'), changes, half);
  let loaded = JSON.parse(JSON.stringify(saved)) as GameState;
  for (let turn = half; turn < data.termTurns; turn++) {
    loaded = advanceTurn(data, loaded, changes[turn]!);
  }
  expect(loaded).toStrictEqual(playTerm('hailstorm'));
});

test('six turns a year keep the rules and the outside driver', () => {
  const scenario = files['scenario.yaml']!;
  const edited = scenario
    .replace('turns_per_year: 4', 'turns_per_year: 6')
    // Toyland's debt is not worn away; here a rate that moves does, so the sums include it.
    .replace('budget:', 'budget:\n  debt_eroded_by: loan_rate');
  const { data: six, warnings } = loadScenario({ ...files, 'scenario.yaml': edited });
  expect(warnings).toEqual([]);
  expect(six.budget.debtErodedBy).not.toBeNull();
  const termYears = data.termTurns / data.turnsPerYear;
  expect(six.termTurns).toBe(termYears * 6);

  for (const pathId of pathIds) {
    checkRules(six, playTerm(pathId, [], six));
    const sixGame = playTerm(pathId, changes, six);
    checkRules(six, sixGame);
    const fourGame = playTerm(pathId);
    expect(sixGame.path, `${pathId}: the seed draws another path`).toBe(fourGame.path);
    for (let year = 0; year <= termYears; year++) {
      for (const index of data.externals) {
        expectClose(
          sixGame.history[year * 6]!.values[index]!,
          fourGame.history[year * data.turnsPerYear]!.values[index]!,
          `${pathId}, end of year ${year}, ${data.variables[index]!.id}`,
        );
      }
    }
  }
});
