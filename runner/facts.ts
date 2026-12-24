/**
 * The facts command: writes what the balance harness must know about a scenario as one JSON file,
 * so that Python never reads the data files itself.
 *
 * `npm run facts -- --scenario toyland --out runs/facts.json`
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { parseArgs } from 'node:util';
import { applyCurve } from '../sim/effects.ts';
import { loadScenario } from '../sim/loadScenario.ts';
import type {
  Effect,
  GameData,
  OrdinaryVariable,
  Policy,
  PolicyPosition,
  Variable,
} from '../sim/model.ts';
import { readScenarioFolder } from './readFolder.ts';
import { reportErrors } from './reportErrors.ts';

/** How finely a curve is sampled for its steepest slope. */
const SLOPE_SAMPLES = 10_000;

/** A variable's range; `null` where it has no `min` or `max`. */
interface Range {
  min: number | null;
  max: number | null;
}

/** One effect row between two variables, with its strength as a share of ranges. */
interface Strength {
  source: string;
  target: string;
  strength: number;
}

/** Reads a variable's range; an accounting variable has none. */
function readRange(variable: Variable): Range {
  if (variable.kind === 'accounting') return { min: null, max: null };
  return { min: variable.min, max: variable.max };
}

/** Names a position the way a change's `to` does: the choice's ID, or else the level. */
function namePosition(position: PolicyPosition): number | string {
  return position.choiceId ?? position.level;
}

/** A policy's allowed levels, lowest first, and the one it starts at. */
function describePolicy(policy: Policy): object {
  return {
    id: policy.id,
    levels: policy.positions.map(namePosition),
    start: namePosition(policy.positions[policy.startPosition]!),
  };
}

/** The steepest slope of a row's curve, with its source scaled to 0–1. */
function findSteepestSlope(effect: Effect): number {
  const width = effect.sourceMax - effect.sourceMin;
  /** The curve at a share of the source's range. */
  const readAt = (sample: number): number =>
    applyCurve(effect, effect.sourceMin + (width * sample) / SLOPE_SAMPLES);
  let steepest = 0;
  for (let sample = 1; sample <= SLOPE_SAMPLES; sample++) {
    const slope = Math.abs(readAt(sample) - readAt(sample - 1)) * SLOPE_SAMPLES;
    steepest = Math.max(steepest, slope);
  }
  return steepest;
}

/**
 * The rows between two variables that both have a range, with their strength: the largest share of
 * the target's range that the row adds per share of the source's range. A row adds `weight` (in the
 * target's units) times the change of its curve, which runs from 0 to 1 over the source's range. Its
 * delays only average the curve over turns, so they cannot make it any stronger.
 *
 * Loops that run through the budget's own code (debt, interest rate, interest bill) or through a
 * situation are not in these rows, so nothing computed from them can see such a loop.
 */
function listStrengths(data: GameData): Strength[] {
  return data.effects.flatMap((effect) => {
    if (effect.source.kind !== 'variable') return [];
    // The loader lets only an ordinary variable be a target, and only a source with a range in.
    const target = data.variables[effect.target] as OrdinaryVariable;
    const share = Math.abs(effect.weight) / (target.max - target.min);
    const source = data.variables[effect.source.index]!.id;
    return [{ source, target: target.id, strength: share * findSteepestSlope(effect) }];
  });
}

/** What the harness must know about a scenario before it can plan. */
export function toFactsJson(data: GameData, scenario: string): string {
  const facts = {
    scenario,
    turns: data.termTurns,
    paths: data.paths.map(({ id, chance }) => ({ id, chance })),
    policies: data.policies.map(describePolicy),
    variables: data.variables.map((variable) => ({
      id: variable.id,
      kind: variable.kind,
      ...readRange(variable),
    })),
    effects: listStrengths(data),
  };
  return `${JSON.stringify(facts, null, 2)}\n`;
}

/** Writes the facts file the command line asks for. */
function runCommand(args: string[]): void {
  const { values } = parseArgs({
    args,
    strict: true,
    options: { scenario: { type: 'string' }, out: { type: 'string' } },
  });
  const { scenario, out } = values;
  if (!scenario || !out) throw new Error('--scenario and --out are both required');
  const { data, warnings } = loadScenario(readScenarioFolder(join('data', scenario)));
  for (const warning of warnings) console.warn(warning);

  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, toFactsJson(data, scenario));
  console.log(`Wrote the facts of ${data.name} to ${out}`);
}

reportErrors(() => runCommand(process.argv.slice(2)));
