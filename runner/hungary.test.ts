/** Loads the real scenario, Hungary, and plays it: untouched on every path, and with one change. */
import { expect, test } from 'vitest';
import { loadScenario } from '../sim/loadScenario.ts';
import { playRun } from '../sim/playRun.ts';
import { readScenarioFolder } from './readFolder.ts';
import { findSeed } from './testScenario.ts';

const { data, warnings } = loadScenario(readScenarioFolder('data/hungary'));
const pathIds = data.paths.map(({ id }) => id);

test('Hungary loads without a warning', () => {
  expect(warnings).toEqual([]);
});

test('turn 0 shows the published totals of 2025', () => {
  const { values } = playRun(data, 1, [], 0).history[0]!;
  const { revenue, spending, interest, balance, debt } = data.budget;
  const shown = [revenue, spending, interest, balance, debt].map((index) => values[index]);
  // Billion forint; sources in data/hungary/variables.yaml.
  expect(shown).toEqual([37447.4, 38285.8, 3306.6, -4145, 64923]);
});

test('turn 0 shows the published tax revenues of 2025', () => {
  const { values, places } = playRun(data, 1, [], 0).history[0]!;
  const revenues = new Map<string, number>();
  for (const [index, policy] of data.policies.entries()) {
    if (policy.kind !== 'tax') continue;
    const rate = policy.positions[places[index]!]!.level / 100;
    revenues.set(policy.id, rate * values[policy.collectedShare!]! * values[policy.taxBase!]!);
  }
  // Billion forint; the figures are in docs/design/scenario.md.
  expect(revenues.get('vat')).toBeCloseTo(8329.3, 1);
  expect(revenues.get('income_tax')).toBeCloseTo(4882.0, 1);
  expect(revenues.get('corporate_tax')).toBeCloseTo(1139.0, 1);
});

test('rising prices wear the debt away from the first turn', () => {
  const { history } = playRun(data, 1, [], 1);
  const { debt, balance } = data.budget;
  const opening = history[0]!.values[debt]!;
  const { values } = history[1]!;
  // Prices rise by 4.4% a year at the start.
  expect(values[debt]).toBeCloseTo(opening - values[balance]! / 4 - (0.044 * opening) / 4, 6);
});

test.each(pathIds)('doing nothing on the %s path reaches the election', (pathId) => {
  const { history } = playRun(data, findSeed(data, pathId), [], data.termTurns);
  expect(history).toHaveLength(data.termTurns + 1);
  for (const { turn, values, voteShare } of history) {
    expect(voteShare, `Turn ${turn}, vote share`).toSatisfy(Number.isFinite);
    for (const [index, value] of values.entries()) {
      expect(value, `Turn ${turn}, ${data.variables[index]!.id}`).toSatisfy(Number.isFinite);
    }
  }
});

test('the vote starts at a tie', () => {
  // Fails when the start drifts by more than 0.05 points of vote, which a changed policy → approval
  // row, range, start or neutral level, or voter share can cause; the shift in variables.yaml is then
  // worked out again.
  expect(playRun(data, 1, [], 0).history[0]!.voteShare).toBeCloseTo(0.5, 3);
});

test('a lower VAT wins votes at once, and a lower health budget loses them', () => {
  /** The vote share after turn 1, on the steady path, with one policy changed in that turn. */
  const voteAfter = (policy: string, to: number): number =>
    playRun(data, findSeed(data, 'steady'), [[{ policy, to }]], 1).history[1]!.voteShare;
  const untouched = voteAfter('vat', 27);
  expect(voteAfter('vat', 25)).toBeGreaterThan(untouched);
  expect(voteAfter('health', 3645)).toBeLessThan(untouched);
});
