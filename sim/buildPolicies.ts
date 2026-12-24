/**
 * Policies as the sim uses them: every position the player can pick, listed once on load.
 *
 * The `!` after a lookup tells the type checker that the entry exists; the loader has checked
 * every ID.
 */
import { monthsBetween, monthsToTurns } from './calendar.ts';
import { DUST } from './findings.ts';
import type { Policy, PolicyPosition } from './model.ts';
import type { RawChoicePolicy, RawNumericPolicy, RawPolicy, RawSettings } from './schema.ts';

/** Builds one policy; `variableIndexes` gives each variable's place in the list, by ID. */
export function buildPolicy(
  policy: RawPolicy,
  settings: RawSettings,
  variableIndexes: Map<string, number>,
): Policy {
  const isTax = policy.kind === 'tax';
  return {
    id: policy.id,
    name: policy.name,
    unit: policy.unit,
    description: policy.description ?? null,
    source: policy.source ?? null,
    kind: policy.kind,
    ...('choices' in policy
      ? buildChoiceLevels(policy, settings)
      : buildNumericLevels(policy, settings)),
    priceRaise: policy.price_raise,
    priceLower: policy.price_lower,
    taxBase: isTax ? variableIndexes.get(policy.base)! : null,
    collectedShare: isTax ? variableIndexes.get(policy.collected_share)! : null,
  };
}

/** The part of a policy that differs between numbers and named choices. */
type PolicyLevels = Pick<
  Policy,
  'positions' | 'startPosition' | 'neutralLevel' | 'moveUnit' | 'earlier'
>;

/** Lists the levels of a numeric policy: whole steps down and up from the starting level. */
function buildNumericLevels(policy: RawNumericPolicy, settings: RawSettings): PolicyLevels {
  const { min, max, step, start, kind, was } = policy;
  // Counting from the start keeps today's level in the list whatever the step is.
  const stepsBelow = Math.floor((start - min) / step + DUST);
  const stepsAbove = Math.floor((max - start) / step + DUST);
  const positions: PolicyPosition[] = [];
  for (let steps = -stepsBelow; steps <= stepsAbove; steps++) {
    const level = removeDust(start + steps * step);
    positions.push({
      choiceId: null,
      choiceName: null,
      level,
      cost: kind === 'spending' ? level : 0,
    });
  }
  return {
    positions,
    startPosition: stepsBelow,
    neutralLevel: policy.neutral,
    moveUnit: (max - min) * settings.capital.unit_share,
    earlier: was ? buildEarlier(was.level, was.until, settings) : null,
  };
}

/** Lists the named choices of a policy; a choice's level is its place in the list. */
function buildChoiceLevels(policy: RawChoicePolicy, settings: RawSettings): PolicyLevels {
  const { choices, was } = policy;
  /** The place of a choice in the list. */
  const levelOf = (choiceId: string): number => choices.findIndex(({ id }) => id === choiceId);
  return {
    positions: choices.map(({ id, name, cost }, level) => ({
      choiceId: id,
      choiceName: name,
      level,
      cost,
    })),
    startPosition: levelOf(policy.start),
    neutralLevel: levelOf(policy.neutral),
    moveUnit: 1,
    earlier: was ? buildEarlier(levelOf(was.level), was.until, settings) : null,
  };
}

/** The level a policy had before a recent change, and how many turns ago it changed. */
function buildEarlier(level: number, until: string, settings: RawSettings): Policy['earlier'] {
  const months = monthsBetween(until, settings.start);
  return { level, turnsBeforeStart: monthsToTurns(months, settings.turns_per_year) };
}

/** Rounds to nine decimals, so that 0.1 + 0.2 is the 0.3 an author would write. */
function removeDust(level: number): number {
  // Adding 0 turns a negative zero into a plain 0; JSON would not keep the difference.
  return Number(level.toFixed(9)) + 0;
}
