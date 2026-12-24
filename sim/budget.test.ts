/**
 * Tests of the budget arithmetic on two taxes, two spending policies and one free policy, and of the
 * budget lines on a whole game of Toyland.
 */
import { describe, expect, it } from 'vitest';
import { changes, data as toyland } from '../runner/testScenario.ts';
import { computeBudget, findOtherLines, listBudgetLines } from './budget.ts';
import type { BudgetLine } from './budget.ts';
import type { GameData, Policy, Variable } from './model.ts';
import { playRun } from './playRun.ts';

// Positions in the values list.
const GDP = 0;
const WAGES = 1;
const SHARE_A = 2;
const SHARE_B = 3;
const RATE = 4;
const INFLATION = 5;

const startValues = [87_000, 41_300, 0.71, 0.92, 5.3, 4];
const PUBLISHED_REVENUE = 36_111;
const PUBLISHED_SPENDING = 38_703;
const DEBT = 64_000;

/** A policy with two positions, starting at the first. */
function makePolicy(overrides: Partial<Policy>): Policy {
  return {
    id: 'policy',
    name: '',
    unit: '',
    description: null,
    source: null,
    kind: 'free',
    positions: [
      { choiceId: null, choiceName: null, level: 10, cost: 0 },
      { choiceId: null, choiceName: null, level: 20, cost: 0 },
    ],
    startPosition: 0,
    neutralLevel: 15,
    moveUnit: 1,
    priceRaise: 1,
    priceLower: 1,
    taxBase: null,
    collectedShare: null,
    earlier: null,
    ...overrides,
  };
}

/** The two positions of a spending policy. */
function makeCosts(first: number, second: number): Policy['positions'] {
  return [
    { choiceId: null, choiceName: null, level: 0, cost: first },
    { choiceId: null, choiceName: null, level: 1, cost: second },
  ];
}

const policies = [
  makePolicy({ kind: 'tax', taxBase: GDP, collectedShare: SHARE_A }),
  makePolicy({ kind: 'tax', taxBase: WAGES, collectedShare: SHARE_B }),
  makePolicy({ kind: 'spending', positions: makeCosts(6_100.7, 7_100.7) }),
  makePolicy({ kind: 'spending', positions: makeCosts(4_250.1, 4_000) }),
  makePolicy({ kind: 'free' }),
];
const startPlaces = [0, 0, 0, 0, 0];

const variables = startValues.map((_, index): Variable => ({
  id: `v${index}`,
  name: '',
  unit: '',
  description: null,
  source: null,
  theme: null,
  key: false,
  better: null,
  kind: 'ordinary',
  min: 0,
  max: 1e6,
}));

const data: GameData = {
  name: 'test',
  credit: [],
  startMonth: '2026-01',
  turnsPerYear: 4,
  termTurns: 2,
  capital: { start: 0, perTurn: 0, cap: 0 },
  voteSteepness: 1,
  shareOf: 0,
  variables,
  startValues,
  computeOrder: [],
  externals: [],
  policies,
  situations: [],
  effects: [],
  budget: {
    // The five accounting indexes are not read by computeBudget.
    revenue: -1,
    spending: -1,
    interest: -1,
    balance: -1,
    debt: -1,
    interestRate: RATE,
    otherRevenueFollows: GDP,
    debtErodedBy: null,
    ...findOtherLines(policies, startValues, PUBLISHED_REVENUE, PUBLISHED_SPENDING),
  },
  trendIndex: [1, 1.5, 2],
  voterLayers: [],
  voterGroups: [],
  combinations: [],
  paths: [],
};

/** The starting values with one of them replaced. */
function withValue(index: number, value: number): number[] {
  return startValues.map((start, i): number => (i === index ? value : start));
}

describe('computeBudget', () => {
  const start = computeBudget(data, startValues, startPlaces, 0, DEBT);

  it('reproduces the published totals exactly at turn 0', () => {
    expect(start.revenue).toBe(PUBLISHED_REVENUE);
    expect(start.spending).toBe(PUBLISHED_SPENDING);
  });

  it('charges interest on the opening debt and moves the debt by the balance', () => {
    expect(start.interest).toBeCloseTo(3_392, 8);
    expect(start.balance).toBe(start.revenue - start.spending - start.interest);
    expect(start.debt).toBe(DEBT - start.balance / 4);
    expect(start.debt).toBeGreaterThan(DEBT);
  });

  it('charges interest at the current rate, not the starting one', () => {
    const dearer = computeBudget(data, withValue(RATE, 10.6), startPlaces, 0, DEBT);
    expect(dearer.interest).toBeCloseTo(2 * start.interest, 8);
  });

  it('applies the trend to all spending and to nothing else', () => {
    const later = computeBudget(data, startValues, startPlaces, 2, DEBT);
    expect(later.spending).toBe(2 * PUBLISHED_SPENDING);
    expect(later.interest).toBe(start.interest);
    expect(later.revenue).toBe(start.revenue);
  });

  it('follows the position of a spending policy', () => {
    const raised = computeBudget(data, startValues, [0, 0, 1, 0, 0], 1, DEBT);
    expect(raised.spending).toBeCloseTo((PUBLISHED_SPENDING + 1_000) * 1.5, 8);
  });

  it('follows a tax rate, its base and its collected share', () => {
    const taxB = 0.1 * 0.92 * 41_300;
    const doubledRate = computeBudget(data, startValues, [0, 1, 0, 0, 0], 0, DEBT);
    expect(doubledRate.revenue - start.revenue).toBeCloseTo(taxB, 8);
    const biggerBase = computeBudget(data, withValue(WAGES, 82_600), startPlaces, 0, DEBT);
    expect(biggerBase.revenue - start.revenue).toBeCloseTo(taxB, 8);
    const halfCollected = computeBudget(data, withValue(SHARE_B, 0.46), startPlaces, 0, DEBT);
    expect(halfCollected.revenue - start.revenue).toBeCloseTo(-taxB / 2, 8);
  });

  it('moves other revenue one for one with the variable it follows', () => {
    // GDP is also the base of the first tax, so everything but the second tax doubles.
    const doubled = computeBudget(data, withValue(GDP, 174_000), startPlaces, 0, DEBT);
    const taxB = 0.1 * 0.92 * 41_300;
    expect(doubled.revenue).toBeCloseTo(2 * PUBLISHED_REVENUE - taxB, 8);
  });

  it.each([
    // A quarter of the yearly rate, on a debt of 64,000.
    { inflation: 4, wornAway: 640 },
    { inflation: 0, wornAway: 0 },
    { inflation: -2, wornAway: -320 },
  ])('wears $wornAway off the debt at $inflation% inflation', ({ inflation, wornAway }) => {
    const eroding = { ...data, budget: { ...data.budget, debtErodedBy: INFLATION } };
    const eroded = computeBudget(eroding, withValue(INFLATION, inflation), startPlaces, 0, DEBT);
    expect(eroded.debt).toBeCloseTo(start.debt - wornAway, 8);
    // Nothing but the debt moves.
    expect({ ...eroded, debt: start.debt }).toEqual(start);
  });
});

describe('listBudgetLines', () => {
  /** Adds up the amounts of a list of lines. */
  const sumLines = (lines: BudgetLine[]): number =>
    lines.reduce((sum, { amount }) => sum + amount, 0);

  it('adds up to revenue and spending on every turn', () => {
    const { history } = playRun(toyland, 2, changes, toyland.termTurns);
    for (const record of history) {
      const { revenue, spending } = listBudgetLines(toyland, record);
      expect(sumLines(revenue)).toBeCloseTo(record.values[toyland.budget.revenue]!, 8);
      expect(sumLines(spending)).toBeCloseTo(record.values[toyland.budget.spending]!, 8);
    }
  });

  it('lists the policies in order and what they leave uncovered last', () => {
    const record = playRun(toyland, 2, [], 0).history[0]!;
    const { revenue, spending } = listBudgetLines(toyland, record);
    // Cheese tax; then bridge repairs and festival days. Nap time costs nothing and has no line.
    expect(revenue.map(({ policy }) => policy)).toEqual([0, null]);
    expect(spending.map(({ policy }) => policy)).toEqual([1, 2, null]);
    // 20% * 0.8 * 500; the levers stand at 60 and 30 coins of the 390.
    expect(revenue[0]!.amount).toBeCloseTo(80, 8);
    expect(spending.map(({ amount }) => amount)).toEqual([60, 30, 300]);
  });
});
