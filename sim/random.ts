/**
 * The seeded random generator, `sfc32`: four 32-bit integers of state and plain integer arithmetic.
 *
 * Nothing is hidden: the caller passes the state in and gets the next state back, so a saved game
 * carries on with exactly the numbers it would have drawn anyway. `| 0` keeps a number a signed
 * 32-bit integer and `>>> 0` reads it as an unsigned one, like numpy's `int32` and `uint32`.
 */
import type { RandomState } from './model.ts';

/** Draws one number in [0, 1) and returns it with the state for the next draw. */
export function nextRandom(state: RandomState): { value: number; state: RandomState } {
  const [a, b, c, d] = state;
  const mixed = (((a + b) | 0) + d) | 0;
  const nextA = b ^ (b >>> 9);
  const nextB = (c + (c << 3)) | 0;
  const rotated = (c << 21) | (c >>> 11);
  const nextC = (rotated + mixed) | 0;
  const nextD = (d + 1) | 0;
  return { value: (mixed >>> 0) / 4294967296, state: [nextA, nextB, nextC, nextD] };
}

/** Starts a generator from a seed; the first 15 draws are dropped so that nearby seeds differ. */
export function createRandom(seed: number): RandomState {
  let state: RandomState = [0x9e3779b9, 0x243f6a88, 0xb7e15162, seed | 0];
  for (let i = 0; i < 15; i++) {
    state = nextRandom(state).state;
  }
  return state;
}

/** Picks an index with one draw, each index as likely as its chance; the chances add up to 1. */
export function drawPath(
  chances: number[],
  state: RandomState,
): { index: number; state: RandomState } {
  const draw = nextRandom(state);
  let cumulative = 0;
  for (const [index, chance] of chances.entries()) {
    cumulative += chance;
    if (draw.value < cumulative) {
      return { index, state: draw.state };
    }
  }
  // Rounding can leave the running sum just short of 1.
  return { index: chances.length - 1, state: draw.state };
}
