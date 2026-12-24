/** Tests for turns, months and the growth indexes. */
import { describe, expect, it } from 'vitest';
import {
  buildDriverSeries,
  buildGrowthIndex,
  isWholeTurns,
  monthsBetween,
  monthsToTurns,
} from './calendar.ts';

describe('months', () => {
  it('turns months into turns, at least one above zero', () => {
    expect(monthsToTurns(0, 4)).toBe(0);
    expect(monthsToTurns(1, 4)).toBe(1);
    expect(monthsToTurns(6, 4)).toBe(2);
    expect(monthsToTurns(6, 6)).toBe(3);
    expect(isWholeTurns(6, 4)).toBe(true);
    expect(isWholeTurns(2, 4)).toBe(false);
  });

  it('counts months between two dates', () => {
    expect(monthsBetween('2025-07', '2026-01')).toBe(6);
  });
});

describe.each([4, 6])('growth indexes at %i turns a year', (turnsPerYear) => {
  const yearlyGrowth = [1.4, 0.4, 0.0, 1.2];
  const series = buildDriverSeries(100, 1.4, yearlyGrowth, turnsPerYear);

  it('grows by the year figure in equal steps', () => {
    const index = buildGrowthIndex(100, [1.4], turnsPerYear);
    expect(index).toHaveLength(turnsPerYear + 1);
    expect(index[turnsPerYear]).toBeCloseTo(101.4, 10);
    for (let turn = 1; turn <= turnsPerYear; turn++) {
      expect(index[turn]! - index[turn - 1]!).toBeCloseTo(1.4 / turnsPerYear, 10);
    }
  });

  it('puts one year of history before the start', () => {
    expect(series[turnsPerYear]).toBe(100);
    expect(series[0]).toBeCloseTo(100 / 1.014, 10);
  });

  it('gives paths that share their first year the same first year', () => {
    const other = buildDriverSeries(100, 1.4, [1.4, 2.0], turnsPerYear);
    const sharedLength = 2 * turnsPerYear + 1;
    expect(other.slice(0, sharedLength)).toEqual(series.slice(0, sharedLength));
  });

  it('never falls year on year, and stands exactly still after a zero year', () => {
    for (let turn = 0; turn <= yearlyGrowth.length * turnsPerYear; turn++) {
      expect(series[turn + turnsPerYear]! / series[turn]!).toBeGreaterThanOrEqual(1);
    }
    const endOfZeroYear = 3 * turnsPerYear;
    expect(series[endOfZeroYear + turnsPerYear]! / series[endOfZeroYear]!).toBe(1);
  });
});
