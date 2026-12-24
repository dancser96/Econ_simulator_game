/**
 * Political capital (D-082): what a policy change costs, and how capital is spent and earned.
 *
 * The price of a move grows with its size, measured in the policy's own unit (a tenth of its range,
 * or one named choice), with separate prices for raising and lowering.
 */
import type { GameData, Policy, PolicyChange } from './model.ts';

/** The capital it takes to move a policy from one position to another in one turn. */
export function changeCost(policy: Policy, fromPosition: number, toPosition: number): number {
  if (fromPosition === toPosition) return 0;
  const move = policy.positions[toPosition]!.level - policy.positions[fromPosition]!.level;
  const x = Math.abs(move) / policy.moveUnit;
  const price = move > 0 ? policy.priceRaise : policy.priceLower;
  const raw = (price * x * (x + 1)) / 2;
  // The 1e-9 keeps floating-point dust from turning an exact 3 into 4.
  return Math.max(1, Math.ceil(raw - 1e-9));
}

/** Finds the position a change asks for: a choice ID or a level. */
export function resolveChange(policy: Policy, to: number | string): number {
  const position = policy.positions.findIndex((candidate) =>
    typeof to === 'string' ? candidate.choiceId === to : Math.abs(candidate.level - to) <= 1e-9,
  );
  if (position === -1) {
    throw new Error(`Policy "${policy.id}" has no position "${to}"`);
  }
  return position;
}

/** Finds a policy's place in the list by its ID. */
export function findPolicy(data: GameData, id: string): number {
  const index = data.policies.findIndex((policy) => policy.id === id);
  if (index === -1) throw new Error(`Unknown policy "${id}"`);
  return index;
}

/** Refuses a turn that changes a policy twice. */
export function refuseRepeats(changes: PolicyChange[]): void {
  const changed = new Set<string>();
  for (const { policy } of changes) {
    if (changed.has(policy)) throw new Error(`Policy "${policy}" is changed twice in one turn`);
    changed.add(policy);
  }
}

/** Applies one turn's changes, refusing the whole set if any is invalid or it costs too much. */
export function chargeChanges(
  data: GameData,
  places: number[],
  changes: PolicyChange[],
  capital: number,
): { places: number[]; spent: number } {
  refuseRepeats(changes);
  const newPlaces = [...places];
  let spent = 0;
  for (const change of changes) {
    const index = findPolicy(data, change.policy);
    const policy = data.policies[index]!;
    newPlaces[index] = resolveChange(policy, change.to);
    spent += changeCost(policy, places[index]!, newPlaces[index]!);
  }
  if (spent > capital) {
    throw new Error(`The changes cost ${spent} political capital, but only ${capital} is held`);
  }
  return { places: newPlaces, spent };
}

/** The capital held going into the next turn: what is left plus the income, up to the cap. */
export function earnCapital(capital: number, spent: number, settings: GameData['capital']): number {
  return Math.min(settings.cap, capital - spent + settings.perTurn);
}
