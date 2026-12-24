import { expect, test } from 'vitest';
import { findChartWindow, readRange, scaleToWindow } from './LineChart.tsx';
import { openScenario } from './scenarios.ts';

const range = { min: 0, max: 20 };

test('without a range the window is the series itself', () => {
  expect(findChartWindow([4.4, 5, 4.6], null)).toEqual({ low: 4.4, high: 5 });
});

test('a small move inside a range gets a fifth of the range, centred on the series', () => {
  const { low, high } = findChartWindow([9, 11], range);
  expect([low, high]).toEqual([8, 12]);
});

test('a series wider than a fifth of the range fills the window', () => {
  expect(findChartWindow([5, 14], range)).toEqual({ low: 5, high: 14 });
});

test('a window that would leave the range is shifted back into it', () => {
  expect(findChartWindow([0.5, 1], range)).toEqual({ low: 0, high: 4 });
  expect(findChartWindow([19, 19.5], range)).toEqual({ low: 16, high: 20 });
});

test('a series that leaves the range stays inside the window', () => {
  const share = { min: -10, max: 2 };
  expect(findChartWindow([-13, -5], share)).toEqual({ low: -13, high: -5 });
  const { low, high } = findChartWindow([-11, -9], share);
  expect(low).toBe(-11);
  expect(high).toBeCloseTo(-8.6);
});

test('a value stands between the top of its window, 0, and the bottom, 1', () => {
  expect(scaleToWindow([9, 11], '%', range).depths).toEqual([0.75, 0.25]);
});

test('without a range, a movement too small to show is a flat line in the middle', () => {
  const { flat, depths } = scaleToWindow([5, 5.0001], '%', null);
  expect(flat).toBe(true);
  expect(depths).toEqual([0.5, 0.5]);
});

test('a figure has a range where the data gives both ends, except a budget figure', () => {
  const { variables } = openScenario('hungary');
  /** The range of the variable with this ID. */
  const read = (id: string): { min: number; max: number } | null =>
    readRange(variables.find((variable) => variable.id === id)!);
  expect(read('unemployment')).toEqual({ min: 1, max: 13 });
  expect(read('debt_share')).toEqual({ min: 40, max: 120 });
  expect(read('growth_abroad_rate')).toBeNull();
  expect(read('debt')).toBeNull();
});
