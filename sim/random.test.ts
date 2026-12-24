/** Tests of the seeded generator: repeatable, in range, and fair when it draws a path. */
import { describe, expect, it } from 'vitest';
import { createRandom, drawPath, nextRandom } from './random.ts';

/** The first `count` numbers a seed gives. */
function drawMany(seed: number, count: number): number[] {
  const drawn: number[] = [];
  let state = createRandom(seed);
  for (let i = 0; i < count; i++) {
    const draw = nextRandom(state);
    drawn.push(draw.value);
    state = draw.state;
  }
  return drawn;
}

describe('nextRandom', () => {
  it('follows the sfc32 steps', () => {
    // By hand: t = 1 + 2 + 4 = 7; a = 2 ^ 0; b = 3 + 24; c = (3 << 21) + 7; d = 5.
    expect(nextRandom([1, 2, 3, 4])).toEqual({ value: 7 / 4294967296, state: [2, 27, 6291463, 5] });
  });

  it('keeps the pinned sequence for seed 1', () => {
    const drawn = drawMany(1, 4).map((value): number => value * 4294967296);
    expect(drawn).toEqual([473542192, 3964317691, 2295682031, 2113742504]);
  });

  it('gives the same sequence for the same seed and another one for the next seed', () => {
    expect(drawMany(1, 100)).toEqual(drawMany(1, 100));
    expect(drawMany(1, 100)).not.toEqual(drawMany(2, 100));
  });

  it('stays in [0, 1)', () => {
    for (const value of drawMany(7, 10_000)) {
      expect(value).toBeGreaterThanOrEqual(0);
      expect(value).toBeLessThan(1);
    }
  });
});

describe('drawPath', () => {
  it('lands within two points of each chance over 20,000 seeds', () => {
    const chances = [0.4, 0.2, 0.25, 0.15];
    const counts = [0, 0, 0, 0];
    for (let seed = 0; seed < 20_000; seed++) {
      counts[drawPath(chances, createRandom(seed)).index]! += 1;
    }
    for (const [index, chance] of chances.entries()) {
      expect(Math.abs(counts[index]! / 20_000 - chance)).toBeLessThan(0.02);
    }
  });

  it('uses exactly one draw', () => {
    const state = createRandom(3);
    expect(drawPath([0.5, 0.5], state).state).toEqual(nextRandom(state).state);
  });
});
