/**
 * From approval to votes: the estimate of the government's vote share, what wins, and where each
 * voter group's approval starts.
 */
import { clamp } from './curves.ts';
import { applyCurve, delaySignal, readPolicyPast } from './effects.ts';
import type { Effect, GameData, OrdinaryVariable, Policy } from './model.ts';

/** The share of a group, 0–1, that votes for the government at a given support of 0–100. */
export function voteShareOf(support: number, steepness: number): number {
  const d = (support - 50) / 50;
  /** An S-shaped curve through zero, using only the square root. */
  const g = (z: number): number => z / Math.sqrt(1 + z * z);
  return 0.5 + (0.5 * g(steepness * d)) / g(steepness);
}

/** The government's vote share, 0–1, weighted over all combinations of voter groups. */
export function estimateVote(data: GameData, values: number[]): number {
  let votes = 0;
  let weights = 0;
  for (const { groups, share } of data.combinations) {
    const approvals = groups.map((group) => values[data.voterGroups[group]!.approval]!);
    const support = approvals.reduce((sum, approval) => sum + approval, 0) / approvals.length;
    votes += share * voteShareOf(support, data.voteSteepness);
    weights += share;
  }
  return votes / weights;
}

/** Says whether a vote share wins: more than half. */
export function hasWon(voteShare: number): boolean {
  return voteShare > 0.5;
}

/** Says whether anything moves any voter group's approval; if not, the vote never changes. */
export function votersReact(data: GameData): boolean {
  return data.effects.some(({ target }) =>
    data.voterGroups.some(({ approval }) => approval === target),
  );
}

/**
 * Where a voter group's approval starts. D-092 gives the level approval settles at: neutral, moved
 * by how far today's policies are from their neutral levels. Of a policy changed shortly before the
 * game (D-049), only the part that has arrived by turn 0 is in the start; the network adds the rest.
 */
export function findStartingApproval(
  target: number,
  variable: OrdinaryVariable,
  neutral: number,
  effects: Effect[],
  policies: Policy[],
): number {
  let approval = neutral;
  for (const effect of effects) {
    if (effect.target !== target || effect.source.kind !== 'policy') continue;
    const policy = policies[effect.source.index]!;
    /** The curve's output for the level the policy stood at on `turn`. */
    const readCurve = (turn: number): number => applyCurve(effect, readPolicyPast(policy, turn));
    const signalAtTurn0 = delaySignal(readCurve, effect, 0);
    approval += effect.weight * (signalAtTurn0 - applyCurve(effect, policy.neutralLevel));
  }
  return clamp(approval, variable.min, variable.max);
}
