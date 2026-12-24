/**
 * What moved a variable between two turns, taken from the contributions that each turn records.
 *
 * A contribution is a running total: what the effect row has added to its target since turn 0, not
 * in that turn alone. What a row did between two turns is therefore the difference of the two. The
 * `!` after a list lookup tells the type checker that the entry exists.
 */
import type { Effect, GameData, TurnRecord } from './model.ts';

/** What moved a variable between two turns: one part per source, the largest first. */
export interface Causes {
  parts: { source: Effect['source']; amount: number }[];
  /**
   * The part of the change the range cut off, or, when the variable comes back from its limit, the
   * push that was first used up there; usually 0.
   */
  heldAtLimit: number;
}

/**
 * Splits an ordinary variable's change between two turns into its causes. The parts plus
 * `heldAtLimit` add up to the change. Throws for any other kind of variable: no effect row moves it.
 */
export function explainChange(
  data: GameData,
  before: TurnRecord,
  after: TurnRecord,
  variable: number,
): Causes {
  const explained = data.variables[variable]!;
  if (explained.kind !== 'ordinary') {
    throw new Error(`"${explained.id}" is not an ordinary variable, so it has no causes to list`);
  }
  const parts: Causes['parts'] = [];
  for (const [row, { source, target }] of data.effects.entries()) {
    if (target !== variable) continue;
    const amount = after.contributions[row]! - before.contributions[row]!;
    const known = parts.find(
      (part) => part.source.kind === source.kind && part.source.index === source.index,
    );
    if (known === undefined) parts.push({ source, amount });
    else known.amount += amount;
  }
  const change = after.values[variable]! - before.values[variable]!;
  const rest = change - parts.reduce((sum, { amount }) => sum + amount, 0);
  // Rolling means and rows that cancel leave remainders around 1e-16 of the range, while the
  // smallest real amount seen is around 1e-6 of it.
  const dust = 1e-9 * (explained.max - explained.min);
  return {
    parts: parts
      .filter(({ amount }) => Math.abs(amount) >= dust)
      .sort((a, b) => Math.abs(b.amount) - Math.abs(a.amount)),
    heldAtLimit: Math.abs(rest) < dust ? 0 : rest,
  };
}
