/** Tests for the named curve shapes. */
import { describe, expect, it } from 'vitest';
import { CURVES, scaleToRange } from './curves.ts';

describe.each(Object.entries(CURVES))('curve %s', (_name, curve) => {
  it('runs from 0 to 1 and never decreases', () => {
    expect(curve(0, 0.4)).toBe(0);
    expect(curve(1, 0.4)).toBe(1);
    for (let step = 1; step <= 100; step++) {
      expect(curve(step / 100, 0.4)).toBeGreaterThanOrEqual(curve((step - 1) / 100, 0.4));
    }
  });
});

describe('threshold curve', () => {
  it('is 0 up to its threshold', () => {
    expect(CURVES.threshold(0.4, 0.4)).toBe(0);
    expect(CURVES.threshold(0.7, 0.4)).toBeCloseTo(0.5, 10);
  });
});

describe('scaleToRange', () => {
  it('cuts off at both ends', () => {
    expect(scaleToRange(5, 10, 20)).toBe(0);
    expect(scaleToRange(15, 10, 20)).toBe(0.5);
    expect(scaleToRange(25, 10, 20)).toBe(1);
  });
});
