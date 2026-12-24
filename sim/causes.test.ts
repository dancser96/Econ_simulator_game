/** Tests that a change splits into its causes, on the recorded game of Toyland. */
import { expect, test } from 'vitest';
import { findSeed } from '../runner/findSeed.ts';
import { changes, data } from '../runner/testScenario.ts';
import { explainChange } from './causes.ts';
import type { TurnRecord } from './model.ts';
import { playRun } from './playRun.ts';

const { history } = playRun(data, findSeed(data, 'hailstorm'), changes, data.termTurns);

/** The place of a variable in the list. */
function findVariable(id: string): number {
  return data.variables.findIndex((variable) => variable.id === id);
}

/** Checks that the causes of a change add up to it. */
function expectToAddUp(before: TurnRecord, after: TurnRecord, variable: number): void {
  const { parts, heldAtLimit } = explainChange(data, before, after, variable);
  const sum = parts.reduce((total, { amount }) => total + amount, heldAtLimit);
  const change = after.values[variable]! - before.values[variable]!;
  const explained = data.variables[variable]!;
  const label = `Turn ${after.turn}, ${explained.id}`;
  expect(sum, label).toBeCloseTo(change, 6);
  // The sum alone cannot fail, because `heldAtLimit` is the remainder.
  if (explained.kind !== 'ordinary') return;
  const inside = [before, after].every(
    ({ values }) => values[variable]! > explained.min && values[variable]! < explained.max,
  );
  if (inside) expect(heldAtLimit, label).toBe(0);
}

test('the causes add up to the change, since the last turn and since the start', () => {
  for (const after of history.slice(1)) {
    for (const variable of data.computeOrder) {
      expectToAddUp(history[after.turn - 1]!, after, variable);
      expectToAddUp(history[0]!, after, variable);
    }
  }
});

test('a variable at the end of its range reports what it was held back by', () => {
  const bridges = findVariable('bridges');
  const atLimit = history.find(({ values }) => values[bridges] === 37)!;
  const { parts, heldAtLimit } = explainChange(data, history[0]!, atLimit, bridges);
  // The repairs alone would have taken the bridges below 37, so the rest pushes back up.
  expect(parts).toHaveLength(1);
  expect(parts[0]!.amount).toBeLessThan(37 - 60);
  expect(heldAtLimit).toBeCloseTo(37 - 60 - parts[0]!.amount, 8);
});

test('a variable that leaves its limit first uses up the push that was cut off there', () => {
  const bridges = findVariable('bridges');
  const [before, after] = [history[11]!, history[12]!];
  expect(before.values[bridges]).toBe(37);
  expect(after.values[bridges]).toBeCloseTo(38.828125, 8);
  const { parts, heldAtLimit } = explainChange(data, before, after, bridges);
  expect(parts).toHaveLength(1);
  expect(parts[0]!.amount).toBeCloseTo(2.9296875, 8);
  expect(heldAtLimit).toBeCloseTo(38.828125 - 37 - 2.9296875, 8);
});

test('no part is floating-point dust, between any two turns', () => {
  for (const variable of data.computeOrder) {
    const explained = data.variables[variable]!;
    if (explained.kind !== 'ordinary') continue;
    const dust = 1e-9 * (explained.max - explained.min);
    for (const before of history) {
      for (const after of history.slice(before.turn + 1)) {
        for (const { amount } of explainChange(data, before, after, variable).parts) {
          expect(Math.abs(amount), `Turn ${after.turn}, ${explained.id}`).toBeGreaterThanOrEqual(
            dust,
          );
        }
      }
    }
  }
});

test('two rows with one source make one part, and the largest part comes first', () => {
  const harvest = findVariable('harvest');
  const last = history[history.length - 1]!;
  const { parts, heldAtLimit } = explainChange(data, history[0]!, last, harvest);
  const sources = parts.map(({ source }) => `${source.kind} ${source.index}`);
  expect(new Set(sources).size).toBe(sources.length);
  const sizes = parts.map(({ amount }) => Math.abs(amount));
  expect(sizes).toEqual(sizes.toSorted((a, b) => b - a));
  expect(heldAtLimit).toBe(0);

  // Toyland's bridge repairs push on the harvest through two rows.
  const repairs = data.policies.findIndex(({ id }) => id === 'bridge_repairs');
  const rows = data.effects.flatMap(({ source, target }, row) =>
    source.kind === 'policy' && source.index === repairs && target === harvest ? [row] : [],
  );
  expect(rows).toHaveLength(2);
  const part = parts.find(({ source }) => source.kind === 'policy' && source.index === repairs)!;
  expect(part.amount).toBeCloseTo(
    rows.reduce((sum, row) => sum + last.contributions[row]!, 0),
    10,
  );
});

test('a source that did not move is left out, and an accounting figure is refused', () => {
  const harvest = findVariable('harvest');
  expect(explainChange(data, history[3]!, history[3]!, harvest)).toEqual({
    parts: [],
    heldAtLimit: 0,
  });
  // The recorded game leaves no dust in a part, so some is added by hand.
  const contributions = history[3]!.contributions.map((amount) => amount + 1e-13);
  const dusty = { ...history[3]!, contributions };
  expect(explainChange(data, history[3]!, dusty, harvest)).toEqual({ parts: [], heldAtLimit: 0 });
  expect(() => explainChange(data, history[0]!, history[1]!, findVariable('debt'))).toThrow(
    '"debt" is not an ordinary variable',
  );
});
