/** Tests for the vote estimate, the winning line and starting approval. */
import { describe, expect, it, test } from 'vitest';
import { readScenarioFolder } from '../runner/readFolder.ts';
import {
  estimateVote,
  findStartingApproval,
  hasWon,
  votersReact,
  voteShareOf,
} from './election.ts';
import { loadScenario } from './loadScenario.ts';
import type { Effect, GameData, OrdinaryVariable, Policy } from './model.ts';

describe('voteShareOf', () => {
  it('runs from no votes to all of them', () => {
    expect(voteShareOf(0, 1)).toBeCloseTo(0, 10);
    expect(voteShareOf(50, 1)).toBe(0.5);
    expect(voteShareOf(100, 1)).toBeCloseTo(1, 10);
  });

  it('is almost a straight line when the steepness is near zero', () => {
    expect(voteShareOf(55, 0.001)).toBeCloseTo(0.55, 4);
  });

  it.each([
    { support: 55, shares: [0.57, 0.61, 0.69] },
    { support: 60, shares: [0.64, 0.71, 0.82] },
    { support: 70, shares: [0.76, 0.85, 0.94] },
  ])('matches the plan table at support $support', ({ support, shares }) => {
    [1, 2, 4].forEach((steepness, column) => {
      expect(voteShareOf(support, steepness)).toBeCloseTo(shares[column]!, 2);
    });
  });
});

describe('estimateVote', () => {
  it('weights each combination by its share', () => {
    const data = {
      voteSteepness: 1,
      voterGroups: [
        { id: 'bakers', name: 'Bakers', layer: 'trade', approval: 0 },
        { id: 'millers', name: 'Millers', layer: 'trade', approval: 1 },
        { id: 'poor', name: 'Poor', layer: 'income', approval: 2 },
      ],
      combinations: [
        { groups: [0, 2], share: 30 },
        { groups: [1, 2], share: 10 },
      ],
    } as GameData;
    const expected = (30 * voteShareOf(60, 1) + 10 * voteShareOf(40, 1)) / 40;
    expect(estimateVote(data, [70, 30, 50])).toBeCloseTo(expected, 10);
  });
});

test('it takes more than half of the votes to win', () => {
  expect(hasWon(0.5)).toBe(false);
  expect(hasWon(0.501)).toBe(true);
});

test.each(['toyland', 'hungary'])('the voters of %s react only through effect rows', (name) => {
  const { data } = loadScenario(readScenarioFolder(`data/${name}`));
  expect(votersReact(data)).toBe(true);
  const approvals = data.voterGroups.map(({ approval }) => approval);
  const effects = data.effects.filter(({ target }) => !approvals.includes(target));
  expect(votersReact({ ...data, effects })).toBe(false);
});

describe('findStartingApproval', () => {
  const variable: OrdinaryVariable = {
    id: 'approval',
    name: 'Approval',
    unit: '',
    description: null,
    source: null,
    theme: null,
    key: false,
    better: null,
    kind: 'ordinary',
    min: 0,
    max: 100,
  };
  // Levels are 0 to 10; only the fields the rule reads are filled in.
  const positions = [0, 8].map((level) => ({ choiceId: null, choiceName: null, level, cost: 0 }));
  const above = { positions, startPosition: 1, neutralLevel: 5, earlier: null } as Policy;
  const below = { positions, startPosition: 0, neutralLevel: 5, earlier: null } as Policy;

  /** A straight-line row from one of the two policies. */
  const row = (index: number, weight: number): Effect => ({
    source: { kind: 'policy', index },
    readsLate: false,
    sourceMin: 0,
    sourceMax: 10,
    target: 0,
    weight,
    curve: 'linear',
    threshold: 0,
    lagTurns: 4,
    phaseInTurns: 4,
    instantShare: 0,
  });

  it('adds what each policy stands away from its neutral level, whatever the delays', () => {
    const effects = [row(0, 20), row(1, 10), { ...row(0, 99), target: 1 }];
    // 50 + 20 * (0.8 - 0.5) + 10 * (0 - 0.5)
    expect(findStartingApproval(0, variable, 50, effects, [above, below])).toBeCloseTo(51, 10);
  });

  it('counts only what has arrived of a change made shortly before the game', () => {
    const levels = [20, 30].map((level) => ({ choiceId: null, choiceName: null, level, cost: 0 }));
    const settled = {
      positions: levels,
      startPosition: 1,
      neutralLevel: 20,
      earlier: null,
    } as Policy;
    const recent: Policy = { ...settled, earlier: { level: 20, turnsBeforeStart: 2 } };
    const effect = { ...row(0, -20), sourceMin: 10, sourceMax: 30, lagTurns: 0, phaseInTurns: 8 };
    // Two of the window's eight turns are at the new level: the mean is 0.625, neutral is 0.5.
    expect(findStartingApproval(0, variable, 50, [effect], [recent])).toBeCloseTo(47.5, 10);
    expect(findStartingApproval(0, variable, 50, [effect], [settled])).toBeCloseTo(40, 10);
  });

  it('cuts off at the variable range', () => {
    expect(findStartingApproval(0, variable, 50, [row(0, 1000)], [above])).toBe(100);
    expect(findStartingApproval(0, variable, 50, [row(0, 1000)], [below])).toBe(0);
  });
});
