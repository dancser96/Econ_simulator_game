/**
 * Calendar arithmetic: months into turns, and indexes that grow by a yearly percentage.
 *
 * Data files speak in months and per-year figures; the sim runs in turns, however many a year has.
 * A growth index rises in equal steps inside a year, so it needs no powers.
 */

/** Turns a duration in months into turns; a duration above zero is at least one turn. */
export function monthsToTurns(months: number, turnsPerYear: number): number {
  const turns = Math.round((months * turnsPerYear) / 12);
  return months > 0 ? Math.max(1, turns) : turns;
}

/** Says whether a duration in months is a whole number of turns. */
export function isWholeTurns(months: number, turnsPerYear: number): boolean {
  return (months * turnsPerYear) % 12 === 0;
}

/** Counts the months from one `YYYY-MM` to another. */
export function monthsBetween(from: string, to: string): number {
  const [fromYear, fromMonth] = from.split('-').map(Number) as [number, number];
  const [toYear, toMonth] = to.split('-').map(Number) as [number, number];
  return (toYear - fromYear) * 12 + (toMonth - fromMonth);
}

/** Builds an index from turn 0 on that grows by exactly each year's percentage over that year. */
export function buildGrowthIndex(
  start: number,
  yearlyGrowth: number[],
  turnsPerYear: number,
): number[] {
  const index = [start];
  // Equal steps keep a year of zero growth exactly still; the export slump's threshold relies on it.
  for (const growth of yearlyGrowth) {
    const yearStart = index[index.length - 1]!;
    for (let k = 1; k <= turnsPerYear; k++) {
      index.push(yearStart * (1 + (growth / 100) * (k / turnsPerYear)));
    }
  }
  return index;
}

/** Builds the same index preceded by one year of history, so `series[turnsPerYear]` is `start`. */
export function buildDriverSeries(
  start: number,
  growthBefore: number,
  yearlyGrowth: number[],
  turnsPerYear: number,
): number[] {
  const yearAgo = start / (1 + growthBefore / 100);
  // The history year's last entry is left out: the game's index begins there, at exactly `start`.
  const history = buildGrowthIndex(yearAgo, [growthBefore], turnsPerYear).slice(0, turnsPerYear);
  return [...history, ...buildGrowthIndex(start, yearlyGrowth, turnsPerYear)];
}
