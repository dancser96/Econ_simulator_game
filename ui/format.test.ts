/** The texts the screen shows, checked with Hungary's own figures and policies. */
import { expect, test } from 'vitest';
import { readScenarioFolder } from '../runner/readFolder.ts';
import { loadScenario } from '../sim/loadScenario.ts';
import {
  formatCapital,
  formatChange,
  formatFigure,
  formatNumber,
  formatPeriod,
  formatPlace,
  formatShareOf,
} from './format.ts';

const { data } = loadScenario(readScenarioFolder('data/hungary'));

/** Finds a policy and writes the setting at one of its levels or choices. */
function showPlace(id: string, wanted: number | string): string {
  const policy = data.policies.find((candidate) => candidate.id === id)!;
  const place = policy.positions.findIndex(({ level, choiceId }) => (choiceId ?? level) === wanted);
  return formatPlace(policy, place);
}

test('a figure has whole numbers from 1,000 on and one decimal below', () => {
  expect(formatNumber(87308)).toBe('87,308');
  expect(formatNumber(486.801)).toBe('486.8');
  expect(formatNumber(999.96)).toBe('1,000');
  expect(formatNumber(-4145)).toBe('−4,145');
  expect(formatNumber(-0.01)).toBe('0.0');
});

test('a figure carries its unit', () => {
  expect(formatFigure(4.4, '%')).toBe('4.4%');
  expect(formatFigure(0.709, 'share')).toBe('70.9%');
  expect(formatFigure(29.4, 'index')).toBe('29.4');
  expect(formatFigure(87308, 'billion forint')).toBe('87,308 billion forint');
  expect(formatFigure(44.4, 'per 10,000 people')).toBe('44.4 per 10,000 people');
});

test('a change has its sign, or says that there is none', () => {
  expect(formatChange(699, 'billion forint')).toBe('+699.0 billion forint');
  expect(formatChange(-0.12, '%')).toBe('−0.1 pts');
  expect(formatChange(0.012, 'share')).toBe('+1.2 pts');
  expect(formatChange(1, '% of the average wage')).toBe('+1.0 pts');
  expect(formatChange(-0.04, '%')).toBe('no change');
  expect(formatChange(0.0004, 'share')).toBe('no change');
  expect(formatChange(0, 'points')).toBe('no change');
});

test('political capital shows no empty decimal', () => {
  expect(formatCapital(12)).toBe('12');
  expect(formatCapital(2.5)).toBe('2.5');
});

test('money is shown as a share of GDP', () => {
  expect(formatShareOf(data, data.startValues[data.budget.debt]!, data.startValues)).toBe(
    '74.4% of GDP',
  );
  expect(formatShareOf(data, -4145, data.startValues)).toBe('−4.7% of GDP');
});

test('a turn is named by its months', () => {
  expect(formatPeriod(data, 0)).toBe('Oct–Dec 2025');
  expect(formatPeriod(data, 1)).toBe('Jan–Mar 2026');
  expect(formatPeriod(data, 5)).toBe('Jan–Mar 2027');
  const sixTurns = { ...data, turnsPerYear: 6 };
  expect(formatPeriod(sixTurns, 1)).toBe('Jan–Feb 2026');
  expect(formatPeriod(sixTurns, 7)).toBe('Jan–Feb 2027');
});

test('a policy shows its level or the name of its choice', () => {
  expect(showPlace('vat', 27)).toBe('27%');
  expect(showPlace('health', 3845)).toBe('3,845 billion forint');
  expect(showPlace('minimum_wage', 43)).toBe('43% of the average wage');
  expect(showPlace('pensions', 'thirteenth_month')).toBe('A 13th month');
});
