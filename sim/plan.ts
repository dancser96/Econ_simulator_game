/**
 * A plan before it is played: what it costs, how far it can go, what it does to the budget and what
 * it pushes on.
 *
 * A plan is `places`, one planned position per policy, next to `from`, the positions they stand at
 * now. The `!` after a list lookup tells the type checker that the entry exists; the load step has
 * checked every index.
 */
import { computeBudget } from './budget.ts';
import { changeCost, findPolicy, refuseRepeats, resolveChange } from './capital.ts';
import { applyCurve } from './effects.ts';
import type { GameData, Policy, PolicyChange, TurnRecord } from './model.ts';

/** One thing a planned change pushes on; the three delays are the effect row's own, in turns. */
export interface Push {
  /** Index of the variable that is pushed. */
  target: number;
  direction: 'up' | 'down';
  lagTurns: number;
  phaseInTurns: number;
  instantShare: number;
}

/** A change a plan asks for; with `partly` it goes as far as the capital allows. */
export interface AskedChange extends PolicyChange {
  partly?: boolean;
}

/** A change with its price in political capital. */
export interface PricedChange extends PolicyChange {
  cost: number;
}

/** The political capital a whole plan costs. */
export function planCost(data: GameData, from: number[], places: number[]): number {
  let cost = 0;
  for (const [index, policy] of data.policies.entries()) {
    cost += changeCost(policy, from[index]!, places[index]!);
  }
  return cost;
}

/** The plan as the list of changes `advanceTurn` takes. */
export function listChanges(data: GameData, from: number[], places: number[]): PolicyChange[] {
  const changes: PolicyChange[] = [];
  for (const [index, policy] of data.policies.entries()) {
    if (places[index] === from[index]) continue;
    changes.push(describeChange(policy, places[index]!));
  }
  return changes;
}

/** The change that sets a policy to a place: a level, or the ID of a named choice. */
function describeChange(policy: Policy, place: number): PolicyChange {
  const { choiceId, level } = policy.positions[place]!;
  return { policy: policy.id, to: choiceId ?? level };
}

/** The lowest and highest place a policy can reach with this much capital. */
export function findReach(
  policy: Policy,
  from: number,
  capital: number,
): { lowest: number; highest: number } {
  // A longer move in the same direction never costs less, so the first one too dear ends the search.
  let lowest = from;
  while (lowest > 0 && changeCost(policy, from, lowest - 1) <= capital) lowest--;
  let highest = from;
  const top = policy.positions.length - 1;
  while (highest < top && changeCost(policy, from, highest + 1) <= capital) highest++;
  return { lowest, highest };
}

/** Splits one turn's wishes into those the capital pays for, in the order given, and the rest. */
export function fitChanges(
  data: GameData,
  places: number[],
  asked: AskedChange[],
  capital: number,
): { made: PricedChange[]; skipped: PricedChange[] } {
  refuseRepeats(asked);
  const made: PricedChange[] = [];
  const skipped: PricedChange[] = [];
  let left = capital;
  for (const { policy: id, to, partly } of asked) {
    const index = findPolicy(data, id);
    const policy = data.policies[index]!;
    const from = places[index]!;
    let place = resolveChange(policy, to);
    if (partly) {
      const { lowest, highest } = findReach(policy, from, left);
      place = Math.min(Math.max(place, lowest), highest);
    }
    if (place === from) continue;
    const cost = changeCost(policy, from, place);
    const priced = { ...describeChange(policy, place), cost };
    if (cost > left) {
      skipped.push(priced);
      continue;
    }
    made.push(priced);
    left -= cost;
  }
  return { made, skipped };
}

/** How much a plan changes the yearly balance, with every other figure as it stands today. */
export function directMoney(data: GameData, record: TurnRecord, places: number[]): number {
  const { values, turn } = record;
  const debt = values[data.budget.debt]!;
  const planned = computeBudget(data, values, places, turn, debt);
  const current = computeBudget(data, values, record.places, turn, debt);
  return planned.balance - current.balance;
}

/** What moving one policy pushes on, one entry per effect row that really moves. */
export function listPushes(data: GameData, policy: number, from: number, to: number): Push[] {
  const { positions } = data.policies[policy]!;
  const pushes: Push[] = [];
  for (const effect of data.effects) {
    const { source, target, weight, lagTurns, phaseInTurns, instantShare } = effect;
    if (source.kind !== 'policy' || source.index !== policy) continue;
    // The curve decides, not the level: a threshold row below its threshold does not move.
    const moved =
      weight *
      (applyCurve(effect, positions[to]!.level) - applyCurve(effect, positions[from]!.level));
    if (moved === 0) continue;
    const direction = moved > 0 ? 'up' : 'down';
    pushes.push({ target, direction, lagTurns, phaseInTurns, instantShare });
  }
  return pushes;
}
