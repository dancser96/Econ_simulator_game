/**
 * The named shapes an effect row can take.
 *
 * A curve sees its source scaled to 0–1 over the source's range and returns 0–1; 0 stays 0 and 1
 * stays 1, so a row's weight is always "how far the target moves when the source crosses its whole
 * range". Only plain arithmetic: `Math.exp`, `Math.log` and powers can differ in the last digit
 * between browsers, which would break "same seed, same run".
 */
import type { CurveName } from './model.ts';

/** Scales a value to 0–1 between `min` and `max`, cut off at both ends. */
export function scaleToRange(value: number, min: number, max: number): number {
  return clamp((value - min) / (max - min), 0, 1);
}

/** Cuts a value off at `min` and `max`. */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

/** One function per curve name. `threshold` is used by the curve of that name only. */
export const CURVES: Record<CurveName, (x: number, threshold: number) => number> = {
  /** Every step of the source counts the same. */
  linear: (x: number): number => x,
  /** The first steps count most. */
  diminishing: (x: number): number => 1 - (1 - x) * (1 - x),
  /** Each further step counts more. */
  accelerating: (x: number): number => x * x,
  /** Nothing up to the threshold, then a straight line up to 1. */
  threshold: (x: number, threshold: number): number =>
    x <= threshold ? 0 : (x - threshold) / (1 - threshold),
};
