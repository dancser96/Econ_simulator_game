/** Tests of the effect network against hand arithmetic, on tiny hand-made scenarios. */
import { describe, expect, it } from 'vitest';
import { computeNetwork, effectContribution } from './effects.ts';
import { findStartingApproval } from './election.ts';
import type {
  CurveName,
  Effect,
  GameData,
  OrdinaryVariable,
  Policy,
  TurnRecord,
  Variable,
} from './model.ts';

/** An ordinary variable from 0 to 100. */
function makeVariable(id: string): Variable {
  const screen = { theme: null, key: false, better: null };
  const text = { id, name: id, unit: '', description: null, source: null, ...screen };
  return { ...text, kind: 'ordinary', min: 0, max: 100 };
}

/** A straight row without delays from policy 0 to variable 0, with parts replaced. */
function makeEffect(overrides: Partial<Effect>): Effect {
  return {
    source: { kind: 'policy', index: 0 },
    readsLate: false,
    sourceMin: 0,
    sourceMax: 10,
    target: 0,
    weight: 8,
    curve: 'linear',
    threshold: 0,
    lagTurns: 0,
    phaseInTurns: 0,
    instantShare: 0,
    ...overrides,
  };
}

/** A policy that can stand at level 0, 5 or 10 and starts at 0. */
function makePolicy(overrides: Partial<Policy>): Policy {
  return {
    id: 'policy',
    name: '',
    unit: '',
    description: null,
    source: null,
    kind: 'free',
    positions: [0, 5, 10].map((level) => ({ choiceId: null, choiceName: null, level, cost: 0 })),
    startPosition: 0,
    neutralLevel: 5,
    moveUnit: 1,
    priceRaise: 1,
    priceLower: 1,
    taxBase: null,
    collectedShare: null,
    earlier: null,
    ...overrides,
  };
}

/** One policy and three variables a, b and c that start at 50, with parts replaced. */
function makeData(overrides: Partial<GameData>): GameData {
  return {
    name: 'test',
    credit: [],
    startMonth: '2026-01',
    turnsPerYear: 4,
    termTurns: 16,
    capital: { start: 0, perTurn: 0, cap: 0 },
    voteSteepness: 1,
    shareOf: 0,
    variables: [makeVariable('a'), makeVariable('b'), makeVariable('c')],
    startValues: [50, 50, 50],
    computeOrder: [0, 1, 2],
    externals: [],
    policies: [makePolicy({})],
    situations: [],
    effects: [],
    budget: {
      revenue: 0,
      spending: 0,
      interest: 0,
      balance: 0,
      debt: 0,
      interestRate: 0,
      otherRevenueFollows: 0,
      debtErodedBy: null,
      otherRevenue: 0,
      otherSpending: 0,
    },
    trendIndex: [],
    voterLayers: [],
    voterGroups: [],
    combinations: [],
    paths: [],
    ...overrides,
  };
}

/** A turn record holding only what the network reads. */
function makeRecord(turn: number, position: number, values: number[], on = false): TurnRecord {
  return {
    turn,
    places: [position],
    values,
    situationsOn: [on],
    contributions: [],
    capital: 0,
    voteShare: 0,
  };
}

/** Plays `turns` turns, with the policy at `positionAt(turn)`; returns the record of every turn. */
function play(data: GameData, turns: number, positionAt: (turn: number) => number): TurnRecord[] {
  const history = [makeRecord(0, data.policies[0]!.startPosition, data.startValues)];
  for (let turn = 1; turn <= turns; turn++) {
    const position = positionAt(turn);
    const previous = history[turn - 1]!.values;
    const result = computeNetwork(data, history, [position], previous);
    const record = makeRecord(turn, position, result.values);
    history.push({ ...record, contributions: result.contributions });
  }
  return history;
}

/** What effect row 0 added in turns 1, 2, 3 and so on. */
function firstRow(history: TurnRecord[]): number[] {
  return history.slice(1).map((record): number => record.contributions[0]!);
}

/** The policy jumps from its lowest to its highest position in turn 3. */
function stepAtTurn3(turn: number): number {
  return turn >= 3 ? 2 : 0;
}

describe('delays', () => {
  it('waits out the lag, then builds up in equal steps', () => {
    const data = makeData({ effects: [makeEffect({ lagTurns: 2, phaseInTurns: 4 })] });
    // Turns 1 to 10: the change is in turn 3, a quarter of 8 arrives each turn from turn 5.
    expect(firstRow(play(data, 10, stepAtTurn3))).toEqual([0, 0, 0, 0, 2, 4, 6, 8, 8, 8]);
  });

  it('gives the instant share at once and delays the rest', () => {
    const effect = makeEffect({ lagTurns: 2, phaseInTurns: 4, instantShare: 0.4 });
    const contributions = firstRow(play(makeData({ effects: [effect] }), 10, stepAtTurn3));
    // 0.4 * 8 = 3.2 at once, then 0.6 * 2 = 1.2 more each turn from turn 5.
    const expected = [0, 0, 3.2, 3.2, 4.4, 5.6, 6.8, 8, 8, 8];
    for (const [index, value] of expected.entries()) {
      expect(contributions[index]).toBeCloseTo(value, 12);
    }
  });

  it('keeps delivering a change from before the game', () => {
    // Level 0 until turn -2, then 10 on turns -1 and 0: at turn 0 half of the change has arrived.
    const policy = makePolicy({ startPosition: 2, earlier: { level: 0, turnsBeforeStart: 2 } });
    const data = makeData({ policies: [policy], effects: [makeEffect({ phaseInTurns: 4 })] });
    expect(firstRow(play(data, 6, (): number => 2))).toEqual([2, 4, 4, 4, 4, 4]);
  });

  it('brings a starting approval to its settled level once the change has arrived', () => {
    const levels = [20, 30].map((level) => ({ choiceId: null, choiceName: null, level, cost: 0 }));
    const earlier = { level: 20, turnsBeforeStart: 2 };
    const policy = makePolicy({ positions: levels, startPosition: 1, neutralLevel: 20, earlier });
    const effect = makeEffect({ sourceMin: 10, sourceMax: 30, weight: -20, phaseInTurns: 8 });
    const variable = makeVariable('a') as OrdinaryVariable;
    const start = findStartingApproval(0, variable, 50, [effect], [policy]);
    const data = makeData({ policies: [policy], effects: [effect] });
    const arrived = firstRow(play(data, 6, (): number => 1))[5]!;
    expect(start + arrived).toBeCloseTo(40, 10);
  });
});

describe('sources', () => {
  it.each<CurveName>(['linear', 'diminishing', 'accelerating', 'threshold'])(
    'adds exactly 0 through the %s curve when nothing has moved',
    (curve) => {
      const effect = makeEffect({
        source: { kind: 'variable', index: 1 },
        sourceMax: 70,
        weight: -3.7,
        curve,
        threshold: 0.3,
        lagTurns: 1,
        phaseInTurns: 3,
        instantShare: 0.35,
      });
      const data = makeData({ effects: [effect] });
      const contribution = effectContribution(
        data,
        effect,
        [makeRecord(0, 0, data.startValues)],
        [0],
        data.startValues,
      );
      expect(contribution).toBe(0);
    },
  );

  it('sees a variable that is known late one turn after it moved', () => {
    const effect = makeEffect({ source: { kind: 'variable', index: 2 }, readsLate: true });
    const data = makeData({ startValues: [50, 50, 0], effects: [effect] });
    const history = [makeRecord(0, 0, [50, 50, 0]), makeRecord(1, 0, [50, 50, 10])];
    expect(effectContribution(data, effect, history.slice(0, 1), [0], [50, 50, 10])).toBe(0);
    expect(effectContribution(data, effect, history, [0], [50, 50, 10])).toBe(8);
  });

  it('sees a situation as 1 or 0, one turn after it switched', () => {
    const source = { kind: 'situation', index: 0 } as const;
    const effect = makeEffect({ source, readsLate: true, sourceMax: 1 });
    const data = makeData({ effects: [effect] });
    const values = data.startValues;
    const history = [makeRecord(0, 0, values), makeRecord(1, 0, values, true)];
    expect(effectContribution(data, effect, history.slice(0, 1), [0], values)).toBe(0);
    expect(effectContribution(data, effect, history, [0], values)).toBe(8);
  });
});

describe('computeNetwork', () => {
  it('cuts a value off at both ends of its range', () => {
    const effects = [makeEffect({ weight: 80 }), makeEffect({ weight: -80, target: 1 })];
    const last = play(makeData({ effects }), 1, (): number => 2)[1]!;
    expect(last.values).toEqual([100, 0, 50]);
    expect(last.contributions).toEqual([80, -80]);
  });

  it('carries a push through a chain in the same turn', () => {
    // Computed in the order b, a, c, so the list order alone would not do.
    const effects = [
      makeEffect({ target: 1, weight: 20 }),
      makeEffect({ source: { kind: 'variable', index: 1 }, sourceMax: 100, weight: 50 }),
      makeEffect({
        source: { kind: 'variable', index: 0 },
        sourceMax: 100,
        target: 2,
        weight: -100,
      }),
    ];
    const data = makeData({ computeOrder: [1, 0, 2], effects });
    const values = play(data, 1, (): number => 2)[1]!.values;
    // b: 50 + 20 = 70. a: 50 + 50 * 0.2 = 60. c: 50 - 100 * 0.1 = 40.
    expect(values[1]).toBe(70);
    expect(values[0]).toBeCloseTo(60, 12);
    expect(values[2]).toBeCloseTo(40, 12);
  });

  it('adds up rows and leaves its arguments and other variables alone', () => {
    const data = makeData({
      computeOrder: [0],
      effects: [makeEffect({}), makeEffect({ weight: -3 })],
    });
    const values = [50, 12, 34];
    const result = computeNetwork(data, [makeRecord(0, 0, data.startValues)], [2], values);
    expect(result.values).toEqual([55, 12, 34]);
    expect(values).toEqual([50, 12, 34]);
  });
});
