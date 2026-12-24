/**
 * The effect network: what every effect row adds to its target in one turn.
 *
 * A row counts how far its source has moved since turn 0, after the row's curve and delays. Every
 * starting figure is therefore exact, and a row whose source never moved adds exactly 0. In pandas
 * terms, with `s` the curve's output per turn: `delayed = s.shift(lag).rolling(max(phase_in, 1)).mean()`.
 *
 * The `!` after a list lookup tells the type checker that the entry exists; the load step has
 * checked every index.
 */
import { clamp, CURVES, scaleToRange } from './curves.ts';
import type { Effect, GameData, OrdinaryVariable, Policy, TurnRecord } from './model.ts';

/** The level a policy stood at on turn 0 or before. */
export function readPolicyPast(policy: Policy, turn: number): number {
  // Turn 0 is the snapshot at the start date and turn 1 is the first period played, so a change
  // made N turns before the start first holds on turn 1 - N; the old level holds up to turn -N.
  if (policy.earlier !== null && turn <= -policy.earlier.turnsBeforeStart) {
    return policy.earlier.level;
  }
  return policy.positions[policy.startPosition]!.level;
}

/** The source's value at turn 0 or before; only a policy can have stood elsewhere before the game. */
function readStartingSource(
  data: GameData,
  effect: Effect,
  sourceTurn: number,
  history: TurnRecord[],
): number {
  const { kind, index } = effect.source;
  if (kind === 'variable') {
    return data.startValues[index]!;
  }
  if (kind === 'situation') {
    return history[0]!.situationsOn[index] ? 1 : 0;
  }
  return readPolicyPast(data.policies[index]!, sourceTurn);
}

/** The source's value as the row sees it at `turn`, which may lie before the game. */
function readSource(
  data: GameData,
  effect: Effect,
  turn: number,
  history: TurnRecord[],
  places: number[],
  values: number[],
): number {
  const sourceTurn = effect.readsLate ? turn - 1 : turn;
  if (sourceTurn <= 0) {
    return readStartingSource(data, effect, sourceTurn, history);
  }
  const { kind, index } = effect.source;
  if (kind === 'situation') {
    return history[sourceTurn]!.situationsOn[index] ? 1 : 0;
  }
  // The turn being computed has no record yet: its figures are the working lists.
  const current = sourceTurn === history.length ? { places, values } : history[sourceTurn]!;
  if (kind === 'variable') {
    return current.values[index]!;
  }
  return data.policies[index]!.positions[current.places[index]!]!.level;
}

/** What the row's curve makes of a source value, after scaling it over the source's range. */
export function applyCurve(effect: Effect, value: number): number {
  const scaled = scaleToRange(value, effect.sourceMin, effect.sourceMax);
  return CURVES[effect.curve](scaled, effect.threshold);
}

/**
 * The curve's output as it arrives at `turn`: the instant share now, the rest as the mean over the
 * delay window.
 */
export function delaySignal(
  readCurve: (turn: number) => number,
  effect: Effect,
  turn: number,
): number {
  const window = Math.max(1, effect.phaseInTurns);
  let sum = 0;
  for (let j = 0; j < window; j++) {
    sum += readCurve(turn - effect.lagTurns - j);
  }
  const delayed = sum / window;
  return effect.instantShare * readCurve(turn) + (1 - effect.instantShare) * delayed;
}

/**
 * What one row adds to its target in the turn being computed, in the target's units. That turn is
 * `history.length`; `places` and `values` are its working lists.
 */
export function effectContribution(
  data: GameData,
  effect: Effect,
  history: TurnRecord[],
  places: number[],
  values: number[],
): number {
  /** The curve's output for the source as it stood at `turn`. */
  const readCurve = (turn: number): number =>
    applyCurve(effect, readSource(data, effect, turn, history, places, values));
  const moved = delaySignal(readCurve, effect, history.length) - delaySignal(readCurve, effect, 0);
  // Adding 0 turns a negative zero into a plain 0; JSON would not keep the difference.
  return effect.weight * moved + 0;
}

/**
 * Computes every ordinary variable for the turn after the last one in `history`, in dependency
 * order, so that a variable sees this turn's value of the ones before it. `values` holds the
 * previous turn's values with this turn's external values already written in. Returns the new
 * values and one contribution per effect row.
 */
export function computeNetwork(
  data: GameData,
  history: TurnRecord[],
  places: number[],
  values: number[],
): { values: number[]; contributions: number[] } {
  const newValues = [...values];
  const contributions = data.effects.map((): number => 0);
  for (const target of data.computeOrder) {
    let sum = 0;
    for (const [row, effect] of data.effects.entries()) {
      if (effect.target === target) {
        const contribution = effectContribution(data, effect, history, places, newValues);
        contributions[row] = contribution;
        sum += contribution;
      }
    }
    const { min, max } = data.variables[target] as OrdinaryVariable;
    newValues[target] = clamp(data.startValues[target]! + sum, min, max);
  }
  return { values: newValues, contributions };
}
