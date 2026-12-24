/** Tests the news of a turn on Toyland games, without a page. */
import { expect, test } from 'vitest';
import { findSeed } from '../runner/findSeed.ts';
import { data } from '../runner/testScenario.ts';
import { playRun } from '../sim/playRun.ts';
import { formatChange } from './format.ts';
import { findQuarterNews } from './quarterNews.ts';
import { openScenario } from './scenarios.ts';

const cheeseTaxUp = [[{ policy: 'cheese_tax', to: 22 }]];

test('there is no news before the first turn', () => {
  expect(findQuarterNews(data, playRun(data, 1, [], 0).history)).toBeNull();
});

test('the lists hold what moved, largest share of its range first, within their limits', () => {
  const { history } = playRun(data, 1, cheeseTaxUp, 3);
  const news = findQuarterNews(data, history)!;
  expect(news.figures.length).toBeGreaterThan(0);
  expect(news.figures.length).toBeLessThanOrEqual(3);
  expect(news.groups.length).toBeGreaterThan(0);
  expect(news.groups.length).toBeLessThanOrEqual(2);

  const [before, after] = history.slice(-2);
  /** How far the variable moved, as a share of its range. */
  const shareOf = (variable: number): number => {
    const spec = data.variables[variable]!;
    if (spec.kind === 'derived' || spec.kind === 'accounting')
      throw new Error(`${spec.id} has no range`);
    return Math.abs(after!.values[variable]! - before!.values[variable]!) / (spec.max - spec.min);
  };
  /** Whether the screen shows the variable's move as a change. */
  const movedVisibly = (variable: number): boolean => {
    const change = after!.values[variable]! - before!.values[variable]!;
    return formatChange(change, data.variables[variable]!.unit) !== 'no change';
  };
  const approvals = data.voterGroups.map(({ approval }) => approval);
  const keyFigures = data.variables.flatMap((spec, index) =>
    spec.key && spec.kind !== 'derived' && spec.kind !== 'accounting' ? [index] : [],
  );
  const lists = [
    { listed: news.figures.map(({ variable }) => variable), candidates: keyFigures, limit: 3 },
    { listed: news.groups.map(({ group }) => approvals[group]!), candidates: approvals, limit: 2 },
  ];
  for (const { listed, candidates, limit } of lists) {
    const shares = listed.map(shareOf);
    expect(shares).toEqual([...shares].sort((a, b) => b - a));
    for (const variable of listed) expect(movedVisibly(variable)).toBe(true);
    const leftOut = candidates.filter((i) => !listed.includes(i) && movedVisibly(i));
    // A list with room to spare leaves nothing out; a full one only what moved less.
    if (listed.length < limit) expect(leftOut).toEqual([]);
    for (const variable of leftOut) expect(shareOf(variable)).toBeLessThanOrEqual(shares.at(-1)!);
  }
});

test('a figure whose move is shown as "no change" takes no place in the list', () => {
  const hungary = openScenario('hungary');
  // In Hungary's first quarter unemployment moves less than a decimal, yet more than most.
  const { history } = playRun(hungary, 1, [], 1);
  const unemployment = hungary.variables.findIndex(({ id }) => id === 'unemployment');
  const change = history[1]!.values[unemployment]! - history[0]!.values[unemployment]!;
  expect(change).not.toBe(0);
  expect(formatChange(change, hungary.variables[unemployment]!.unit)).toBe('no change');
  const { figures } = findQuarterNews(hungary, history)!;
  expect(figures.map(({ variable }) => variable)).not.toContain(unemployment);
});

test('a situation is reported as it starts, stays on and ends', () => {
  // The hailstorm path turns the weather's growth negative, which starts the long drizzle.
  const seed = findSeed(data, 'hailstorm');
  const { history } = playRun(data, seed, [], data.termTurns);
  const drizzle = data.situations.findIndex(({ id }) => id === 'long_drizzle');
  const first = history.findIndex(({ situationsOn }) => situationsOn[drizzle]);
  const over = history.findIndex(
    ({ situationsOn }, turn) => turn > first && !situationsOn[drizzle],
  );
  expect(first).toBeGreaterThan(0);
  expect(over).toBeGreaterThan(first + 1);

  /** The news as it stood after `turn`. */
  const newsAt = (turn: number): ReturnType<typeof findQuarterNews> =>
    findQuarterNews(data, history.slice(0, turn + 1));
  expect(newsAt(first)!.started).toContain(drizzle);
  expect(newsAt(first + 1)!.stillOn).toContain(drizzle);
  expect(newsAt(first + 1)!.started).not.toContain(drizzle);
  expect(newsAt(over)!.ended).toContain(drizzle);
});
