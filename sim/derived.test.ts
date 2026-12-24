/** Tests of the figures worked out from other variables. */
import { describe, expect, it } from 'vitest';
import { computeDerived } from './derived.ts';
import type { GameData, Path, Variable } from './model.ts';

const text = {
  name: '',
  unit: '',
  description: null,
  source: null,
  theme: null,
  key: false,
  better: null,
};
const variables: Variable[] = [
  { ...text, id: 'debt', kind: 'accounting' },
  { ...text, id: 'gdp', kind: 'ordinary', min: 0, max: 1000 },
  { ...text, id: 'abroad', kind: 'external', min: 0, max: 200 },
  {
    ...text,
    id: 'debt_share',
    kind: 'derived',
    min: null,
    max: null,
    formula: 'share',
    of: 0,
    over: 1,
  },
  {
    ...text,
    id: 'growth',
    kind: 'derived',
    min: null,
    max: null,
    formula: 'yearly_growth',
    of: 2,
    over: null,
  },
];

const data: GameData = {
  name: 'test',
  credit: [],
  startMonth: '2026-01',
  turnsPerYear: 2,
  termTurns: 4,
  capital: { start: 0, perTurn: 0, cap: 0 },
  voteSteepness: 1,
  shareOf: 0,
  variables,
  startValues: [150, 200, 110, 75, 10],
  computeOrder: [1],
  externals: [2],
  policies: [],
  situations: [],
  effects: [],
  budget: {
    revenue: 0,
    spending: 0,
    interest: 0,
    balance: 0,
    debt: 0,
    interestRate: 0,
    otherRevenueFollows: 1,
    debtErodedBy: null,
    otherRevenue: 0,
    otherSpending: 0,
  },
  trendIndex: [1, 1, 1, 1, 1],
  voterLayers: [],
  voterGroups: [],
  combinations: [],
  paths: [],
};

// Two turns a year; the first two entries are the year before the game.
const path: Path = { id: 'only', chance: 1, series: [[100, 105, 110, 126, 110, 63]] };

describe('computeDerived', () => {
  it('works out a share in percent and leaves everything else alone', () => {
    const values = [150, 200, 110, 0, 0];
    const result = computeDerived(data, values, path, 0);
    expect(result[3]).toBe(75);
    expect(result.slice(0, 3)).toEqual([150, 200, 110]);
    expect(values).toEqual([150, 200, 110, 0, 0]);
  });

  it('works out growth against a year earlier', () => {
    const growth = [0, 1, 2, 3].map(
      (turn): number => computeDerived(data, data.startValues, path, turn)[4]!,
    );
    expect(growth[0]).toBeCloseTo(10, 10);
    expect(growth[1]).toBeCloseTo(20, 10);
    expect(growth[2]).toBe(0);
    expect(growth[3]).toBe(-50);
  });
});
