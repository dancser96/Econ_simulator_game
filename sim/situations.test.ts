/** Tests for situations switching on and off. */
import { describe, expect, it } from 'vitest';
import type { GameData, Situation } from './model.ts';
import { switchSituations } from './situations.ts';

const debtPanic: Situation = {
  id: 'debt_panic',
  name: 'Debt panic',
  description: null,
  reads: 0,
  onWhen: 'above',
  on: 85,
  off: 80,
};
const shortage: Situation = {
  id: 'shortage',
  name: 'Shortage',
  description: null,
  reads: 0,
  onWhen: 'below',
  on: 40,
  off: 42,
};

/** Follows one situation over a row of readings, starting off. */
function follow(situation: Situation, readings: number[]): boolean[] {
  const data = { situations: [situation] } as GameData;
  let on = [false];
  return readings.map((reading) => {
    on = switchSituations(data, [reading], on);
    return on[0]!;
  });
}

describe('switchSituations', () => {
  it('switches on above, stays on inside the gap, then off', () => {
    expect(follow(debtPanic, [85, 86, 82, 80, 79, 82])).toEqual([
      false,
      true,
      true,
      true,
      false,
      false,
    ]);
  });

  it('mirrors this for a situation that switches on below', () => {
    expect(follow(shortage, [40, 39, 41, 42, 43, 41])).toEqual([
      false,
      true,
      true,
      true,
      false,
      false,
    ]);
  });
});
