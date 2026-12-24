/** Tests a plan against what the game does with it, on Toyland, and one figure on Hungary. */
import { describe, expect, it, test } from 'vitest';
import { readScenarioFolder } from '../runner/readFolder.ts';
import { data } from '../runner/testScenario.ts';
import { changeCost, chargeChanges } from './capital.ts';
import { advanceTurn, startGame } from './game.ts';
import { loadScenario } from './loadScenario.ts';
import type { GameData, TurnRecord } from './model.ts';
import { directMoney, findReach, fitChanges, listChanges, listPushes, planCost } from './plan.ts';
import type { AskedChange } from './plan.ts';

// Enough capital that a whole plan fits into turn 1, and a cap that hides nothing.
const rich: GameData = { ...data, capital: { start: 100, perTurn: 4, cap: 1000 } };
const start = startGame(rich, 1);
const from = start.history[0]!.places;

/** The place of a policy in the list. */
function findPolicy(source: GameData, id: string): number {
  return source.policies.findIndex((policy) => policy.id === id);
}

/** Today's places with some policies moved by a number of places. */
function movePlaces(moves: Record<string, number>): number[] {
  return rich.policies.map(({ id }, index) => from[index]! + (moves[id] ?? 0));
}

test('a plan costs what the turn charges, and its changes lead to its places', () => {
  const places = movePlaces({ cheese_tax: 2, bridge_repairs: -3, festival_days: 1 });
  const changes = listChanges(rich, from, places);
  expect(changes).toEqual([
    { policy: 'cheese_tax', to: 22 },
    { policy: 'bridge_repairs', to: 45 },
    { policy: 'festival_days', to: 'whole_week' },
  ]);
  const played = advanceTurn(rich, start, changes).history[1]!;
  expect(played.places).toEqual(places);
  expect(planCost(rich, from, places)).toBe(100 + 4 - played.capital);
  expect(planCost(rich, from, places)).toBeGreaterThan(0);
});

test('a plan without changes is empty and free', () => {
  expect(listChanges(rich, from, from)).toEqual([]);
  expect(planCost(rich, from, from)).toBe(0);
  expect(directMoney(rich, start.history[0]!, from)).toBe(0);
});

describe('findReach', () => {
  it('stops where one more step costs too much, in both directions', () => {
    const index = findPolicy(data, 'cheese_tax');
    const tax = data.policies[index]!;
    const { lowest, highest } = findReach(tax, from[index]!, 4);
    expect(changeCost(tax, from[index]!, lowest)).toBeLessThanOrEqual(4);
    expect(changeCost(tax, from[index]!, lowest - 1)).toBeGreaterThan(4);
    expect(changeCost(tax, from[index]!, highest)).toBeLessThanOrEqual(4);
    expect(changeCost(tax, from[index]!, highest + 1)).toBeGreaterThan(4);
    // Lowering this tax is cheaper than raising it, so it can go further down.
    expect(from[index]! - lowest).toBeGreaterThan(highest - from[index]!);
  });

  it('reaches as far as the turn itself allows', () => {
    const poor: GameData = { ...data, capital: { ...data.capital, start: 4 } };
    const index = findPolicy(data, 'cheese_tax');
    const { lowest, highest } = findReach(data.policies[index]!, from[index]!, 4);
    /** Plays the first turn with the tax moved to a place. */
    function playAt(place: number): void {
      const places = [...from];
      places[index] = place;
      advanceTurn(poor, startGame(poor, 1), listChanges(poor, from, places));
    }
    for (const place of [lowest, highest]) expect(() => playAt(place)).not.toThrow();
    for (const place of [lowest - 1, highest + 1]) expect(() => playAt(place)).toThrow(/capital/);
  });

  it('stays put without capital and stops at the ends of the list with plenty', () => {
    const index = findPolicy(data, 'festival_days');
    const festival = data.policies[index]!;
    expect(findReach(festival, 1, 0)).toEqual({ lowest: 1, highest: 1 });
    expect(findReach(festival, 1, 1000)).toEqual({ lowest: 0, highest: 2 });
  });
});

describe('fitChanges', () => {
  /** Toyland with every price at 1 for a unit up or down: 1 unit costs 1, 2 cost 3, 3 cost 6. */
  const priced: GameData = {
    ...data,
    policies: data.policies.map((policy) => ({ ...policy, priceRaise: 1, priceLower: 1 })),
  };

  // The cheese tax starts at 20 with a unit of 2; the bridges at 60 with a unit of 8 coins.
  it('skips what the first change left no capital for, and still makes a cheaper third', () => {
    const asked: AskedChange[] = [
      { policy: 'cheese_tax', to: 24 },
      { policy: 'bridge_repairs', to: 100 },
      { policy: 'festival_days', to: 'whole_week' },
    ];
    expect(fitChanges(priced, from, asked, 4)).toEqual({
      made: [
        { policy: 'cheese_tax', to: 24, cost: 3 },
        { policy: 'festival_days', to: 'whole_week', cost: 1 },
      ],
      skipped: [{ policy: 'bridge_repairs', to: 100, cost: 15 }],
    });
  });

  it('goes partly towards a level as far as findReach does, and never past the level', () => {
    const index = findPolicy(priced, 'cheese_tax');
    const tax = priced.policies[index]!;
    const { lowest, highest } = findReach(tax, from[index]!, 4);
    /** The level reached when asking for one with 4 points of capital. */
    const reach = (to: number): number | string | undefined =>
      fitChanges(priced, from, [{ policy: 'cheese_tax', to, partly: true }], 4).made[0]?.to;
    expect(reach(30)).toBe(tax.positions[highest]!.level);
    expect(reach(10)).toBe(tax.positions[lowest]!.level);
    expect(reach(21)).toBe(21);
  });

  it('fits a partly change to what is left, and drops a change to the level already held', () => {
    const asked: AskedChange[] = [
      { policy: 'cheese_tax', to: 24 },
      { policy: 'bridge_repairs', to: 100, partly: true },
      { policy: 'nap_time', to: 20 },
    ];
    expect(fitChanges(priced, from, asked, 4)).toEqual({
      made: [
        { policy: 'cheese_tax', to: 24, cost: 3 },
        { policy: 'bridge_repairs', to: 65, cost: 1 },
      ],
      skipped: [],
    });
  });

  it('keeps only what the turn accepts, at the same cost', () => {
    const asked: AskedChange[] = [
      { policy: 'nap_time', to: 60 },
      { policy: 'bridge_repairs', to: 20, partly: true },
      { policy: 'cheese_tax', to: 19 },
      { policy: 'festival_days', to: 'none' },
    ];
    for (let capital = 0; capital <= 60; capital++) {
      const { made } = fitChanges(data, from, asked, capital);
      const cost = made.reduce((sum, change) => sum + change.cost, 0);
      expect(chargeChanges(data, from, made, capital).spent).toBe(cost);
    }
  });
});

describe('directMoney', () => {
  it('is about 308 billion forint a year for one more point of VAT in Hungary', () => {
    const hungary = loadScenario(readScenarioFolder('data/hungary')).data;
    const record = startGame(hungary, 1).history[0]!;
    const places = [...record.places];
    places[findPolicy(hungary, 'vat')]! += 1;
    expect(Math.abs(directMoney(hungary, record, places) - 308)).toBeLessThan(2);
  });

  it('counts more spending as a minus, with the trend of the turn', () => {
    const places = movePlaces({ bridge_repairs: 2 });
    const later: TurnRecord = { ...start.history[0]!, turn: 8 };
    expect(directMoney(rich, later, places)).toBeCloseTo(-10 * data.trendIndex[8]!, 8);
  });
});

describe('listPushes', () => {
  /** The pushes of one policy moving between two places, as "target direction". */
  function describePushes(id: string, start: number, to: number): string[] {
    return listPushes(data, findPolicy(data, id), start, to).map(
      ({ target, direction }) => `${data.variables[target]!.id} ${direction}`,
    );
  }

  it('gives one entry per row, with the row direction and delays', () => {
    const pushes = listPushes(data, findPolicy(data, 'bridge_repairs'), 8, 9);
    const harvest = data.variables.findIndex(({ id }) => id === 'harvest');
    expect(pushes).toHaveLength(4);
    expect(pushes.filter(({ target }) => target === harvest)).toEqual([
      { target: harvest, direction: 'up', lagTurns: 0, phaseInTurns: 0, instantShare: 0 },
      { target: harvest, direction: 'up', lagTurns: 4, phaseInTurns: 4, instantShare: 0 },
    ]);
  });

  it('turns the direction round for a negative weight and for a move down', () => {
    expect(describePushes('festival_days', 1, 2)).toEqual([
      'grumpiness down',
      'approval_lake_folk up',
    ]);
    expect(describePushes('festival_days', 1, 0)).toEqual([
      'grumpiness up',
      'approval_lake_folk down',
    ]);
  });

  it('leaves out a threshold row until the threshold is passed', () => {
    // Places are steps of 5 minutes; the bakers notice nothing until 40 minutes, place 8.
    expect(describePushes('nap_time', 4, 8)).not.toContain('approval_bakers down');
    expect(describePushes('nap_time', 4, 9)).toContain('approval_bakers down');
  });
});
