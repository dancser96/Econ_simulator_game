/** Tests for political capital, against the example table in `docs/design/turn.md`. */
import { describe, expect, it } from 'vitest';
import { chargeChanges, changeCost, earnCapital, resolveChange } from './capital.ts';
import type { GameData, Policy, PolicyPosition } from './model.ts';

/** Builds a policy from its levels and prices; the other fields do not matter here. */
function makePolicy(
  id: string,
  positions: PolicyPosition[],
  moveUnit: number,
  priceRaise: number,
  priceLower: number,
): Policy {
  return {
    id,
    name: id,
    unit: '',
    description: null,
    source: null,
    kind: 'free',
    positions,
    startPosition: 0,
    neutralLevel: 0,
    moveUnit,
    priceRaise,
    priceLower,
    taxBase: null,
    collectedShare: null,
    earlier: null,
  };
}

/** Builds a numeric policy whose unit is a tenth of its range. */
function makeNumeric(
  id: string,
  min: number,
  max: number,
  step: number,
  priceRaise: number,
  priceLower: number,
): Policy {
  const positions: PolicyPosition[] = [];
  for (let level = min; level <= max; level += step) {
    positions.push({ choiceId: null, choiceName: null, level, cost: 0 });
  }
  return makePolicy(id, positions, (max - min) * 0.1, priceRaise, priceLower);
}

const vat = makeNumeric('vat', 15, 35, 1, 3, 2);
const incomeTax = makeNumeric('income_tax', 10, 40, 1, 4.5, 3);
const corporateTax = makeNumeric('corporate_tax', 5, 30, 1, 1.5, 1);
const health = makeNumeric('health', 2645, 5045, 100, 1, 1.5);
const pensions = makePolicy(
  'pensions',
  ['twelve', 'thirteen', 'fourteen'].map((choiceId, level) => ({
    choiceId,
    choiceName: choiceId,
    level,
    cost: 0,
  })),
  1,
  5,
  8,
);

/** The cost of moving a number of steps up or down; only the distance matters, not the start. */
function costOfMove(policy: Policy, steps: number, direction: 'up' | 'down'): number {
  const top = policy.positions.length - 1;
  return direction === 'up' ? changeCost(policy, 0, steps) : changeCost(policy, top, top - steps);
}

describe('changeCost', () => {
  // Popular is lowering a tax or raising spending.
  it.each([
    { policy: vat, steps: 1, popular: 1, unpopular: 2 },
    { policy: vat, steps: 2, popular: 2, unpopular: 3 },
    { policy: vat, steps: 4, popular: 6, unpopular: 9 },
    { policy: vat, steps: 6, popular: 12, unpopular: 18 },
    { policy: incomeTax, steps: 3, popular: 3, unpopular: 5 },
    { policy: incomeTax, steps: 6, popular: 9, unpopular: 14 },
    { policy: corporateTax, steps: 5, popular: 3, unpopular: 5 },
    { policy: health, steps: 1, popular: 1, unpopular: 1 },
    { policy: health, steps: 3, popular: 2, unpopular: 3 },
    { policy: health, steps: 6, popular: 5, unpopular: 7 },
    { policy: pensions, steps: 1, popular: 5, unpopular: 8 },
    { policy: pensions, steps: 2, popular: 15, unpopular: 24 },
  ])('$policy.id by $steps steps', ({ policy, steps, popular, unpopular }) => {
    const isTax = [vat, incomeTax, corporateTax].includes(policy);
    expect(costOfMove(policy, steps, isTax ? 'down' : 'up')).toBe(popular);
    expect(costOfMove(policy, steps, isTax ? 'up' : 'down')).toBe(unpopular);
  });

  it('costs nothing to stay', () => {
    expect(changeCost(vat, 3, 3)).toBe(0);
  });
});

describe('resolveChange', () => {
  it('finds a level or a choice and names what it cannot find', () => {
    expect(resolveChange(vat, 27)).toBe(12);
    expect(resolveChange(pensions, 'fourteen')).toBe(2);
    expect(() => resolveChange(vat, 50)).toThrow('"vat" has no position "50"');
  });
});

describe('chargeChanges', () => {
  const data = { policies: [vat, pensions] } as GameData;
  const start = [12, 1];

  it('moves the policies and totals the cost', () => {
    const result = chargeChanges(data, start, [{ policy: 'vat', to: 26 }], 4);
    expect(result).toEqual({ places: [11, 1], spent: 1 });
    expect(start).toEqual([12, 1]);
  });

  it('refuses an unaffordable set', () => {
    const changes = [
      { policy: 'vat', to: 29 },
      { policy: 'pensions', to: 'fourteen' },
    ];
    expect(() => chargeChanges(data, start, changes, 4)).toThrow(/cost 8 .* only 4/);
  });

  it('refuses a duplicated or unknown policy', () => {
    const twice = [
      { policy: 'vat', to: 26 },
      { policy: 'vat', to: 28 },
    ];
    expect(() => chargeChanges(data, start, twice, 12)).toThrow('"vat" is changed twice');
    expect(() => chargeChanges(data, start, [{ policy: 'tea', to: 1 }], 12)).toThrow('"tea"');
  });
});

describe('earnCapital', () => {
  const settings = { start: 4, perTurn: 4, cap: 12 };

  it('adds the income up to the cap', () => {
    expect(earnCapital(4, 3, settings)).toBe(5);
    expect(earnCapital(11, 0, settings)).toBe(12);
  });
});
