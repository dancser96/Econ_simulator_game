/**
 * What happened in the last turn: the situations that started, ended or are still on, and the key
 * figures and voter groups that moved most. It only picks them; `QuarterBox` words them.
 */
import type { GameData, TurnRecord } from '../sim/model.ts';
import { formatChange } from './format.ts';

/** What happened in the last turn, ready to be put into sentences. */
export interface QuarterNews {
  /** Situations that started, ended, and are still on: indexes into `data.situations`. */
  started: number[];
  ended: number[];
  stillOn: number[];
  /** The key figures that moved most, largest first: at most three. */
  figures: { variable: number; change: number }[];
  /** The voter groups whose approval moved most, largest first: at most two. */
  groups: { group: number; change: number }[];
}

/** Compares the last two turns; null before the first turn is played. */
export function findQuarterNews(data: GameData, history: TurnRecord[]): QuarterNews | null {
  if (history.length < 2) return null;
  const [before, after] = history.slice(-2) as [TurnRecord, TurnRecord];
  const situations = data.situations.map((_, index) => index);
  const keyFigures = data.variables.flatMap(({ key }, index) => (key ? [index] : []));
  const approvals = data.voterGroups.map(({ approval }) => approval);
  return {
    started: situations.filter((i) => after.situationsOn[i] && !before.situationsOn[i]),
    ended: situations.filter((i) => !after.situationsOn[i] && before.situationsOn[i]),
    stillOn: situations.filter((i) => after.situationsOn[i] && before.situationsOn[i]),
    figures: rankMoves(data, before, after, keyFigures).slice(0, 3),
    groups: rankMoves(data, before, after, approvals)
      .slice(0, 2)
      .map(({ variable, change }) => ({ group: approvals.indexOf(variable), change })),
  };
}

/**
 * The variables among `candidates` that moved visibly, largest first. Size is the share of the
 * variable's own range, so that billions and percents compare; one without a range is left out
 * (D-154). A move shown as "no change" is dropped here, so that it takes no place in a short list.
 */
function rankMoves(
  data: GameData,
  before: TurnRecord,
  after: TurnRecord,
  candidates: number[],
): { variable: number; change: number }[] {
  const moves = candidates.flatMap((variable) => {
    const spec = data.variables[variable]!;
    const change = after.values[variable]! - before.values[variable]!;
    // Derived figures stay out, as D-154 has it: their min and max only scale rows and charts.
    if (spec.kind === 'derived' || spec.kind === 'accounting') return [];
    if (formatChange(change, spec.unit) === 'no change') return [];
    return [{ variable, change, share: Math.abs(change) / (spec.max - spec.min) }];
  });
  moves.sort((a, b) => b.share - a.share);
  return moves.map(({ variable, change }) => ({ variable, change }));
}
