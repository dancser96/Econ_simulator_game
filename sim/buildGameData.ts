/**
 * Turns a scenario's checked raw objects into `GameData`: IDs become places in lists, months become
 * turns, and every starting figure is worked out.
 *
 * The `!` after a lookup tells the type checker that the entry exists. The loader has already
 * checked every ID, range and required field, so nothing is checked again here.
 */
import { buildPolicy } from './buildPolicies.ts';
import { findOtherLines } from './budget.ts';
import { buildDriverSeries, buildGrowthIndex, monthsToTurns } from './calendar.ts';
import { findSourceRange, listSameTurnEdges } from './checkEffects.ts';
import { scaleToRange } from './curves.ts';
import { orderVariables } from './dependencyOrder.ts';
import { computeDerived } from './derived.ts';
import { findStartingApproval } from './election.ts';
import type {
  BudgetSettings,
  Effect,
  GameData,
  OrdinaryVariable,
  Path,
  Policy,
  Situation,
  Variable,
  VoterGroup,
  Combination,
} from './model.ts';
import type {
  RawEffect,
  RawScenario,
  RawSettings,
  RawSituation,
  RawVariable,
  RawVoters,
} from './schema.ts';

/** Each entity's place in its list, by ID. */
type Indexes = Map<string, number>;

/** Builds the data a game runs on from a checked scenario. */
export function buildGameData(raw: RawScenario): GameData {
  const { scenario } = raw;
  const { start, per_turn, cap } = scenario.capital;
  const turnsPerYear = scenario.turns_per_year;
  const variableIndexes = indexIds(raw.variables);
  const variables = raw.variables.map((variable) => buildVariable(variable, variableIndexes));
  const policies = raw.policies.map((policy) => buildPolicy(policy, scenario, variableIndexes));
  const effects = buildEffects(raw, variableIndexes);
  const voterGroups = buildVoterGroups(raw.voters, variableIndexes);
  const startValues = findStartValues(raw.variables, variables, voterGroups, effects, policies);
  const yearlyTrend = Array<number>(scenario.term_years).fill(scenario.budget.spending_trend);

  const data: GameData = {
    name: scenario.name,
    credit: (scenario.credit ?? []).map(({ text, url }) => ({ text, url: url ?? null })),
    startMonth: scenario.start,
    turnsPerYear,
    termTurns: scenario.term_years * turnsPerYear,
    capital: { start, perTurn: per_turn, cap },
    voteSteepness: scenario.vote_steepness,
    shareOf: variableIndexes.get(scenario.share_of)!,
    variables,
    startValues,
    computeOrder: orderVariables(variables.length, listSameTurnEdges(raw)).filter(
      (index) => variables[index]!.kind === 'ordinary',
    ),
    externals: [...variables.keys()].filter((index) => variables[index]!.kind === 'external'),
    policies,
    situations: raw.situations.map((situation) => buildSituation(situation, variableIndexes)),
    effects,
    budget: buildBudget(scenario, variableIndexes, policies, startValues),
    trendIndex: buildGrowthIndex(1, yearlyTrend, turnsPerYear),
    voterLayers: raw.voters.layers.map(({ id, name }) => ({ id, name })),
    voterGroups,
    combinations: buildCombinations(raw.voters, voterGroups),
    paths: buildPaths(raw),
  };
  // Last, because the formulas read the finished figures. Any path will do: turn 0 looks only at
  // the year before the game, which all paths share.
  return { ...data, startValues: computeDerived(data, startValues, data.paths[0]!, 0) };
}

/** Maps each ID to its place in the list. */
function indexIds(entries: { id: string }[]): Indexes {
  return new Map(entries.map(({ id }, index) => [id, index]));
}

/** Builds one variable of any of the four kinds. */
function buildVariable(variable: RawVariable, variableIndexes: Indexes): Variable {
  const { id, name, unit, description = null, source = null } = variable;
  const { theme = null, key, better = null } = variable;
  const text = { id, name, unit, description, source, theme, key, better };
  switch (variable.kind) {
    case 'ordinary':
    case 'external':
      return { ...text, kind: variable.kind, min: variable.min, max: variable.max };
    case 'accounting':
      return { ...text, kind: 'accounting' };
    case 'derived': {
      const { formula } = variable;
      const of = variableIndexes.get(variable.of)!;
      const over = formula === 'share' ? variableIndexes.get(variable.over)! : null;
      const { min = null, max = null } = variable;
      return { ...text, kind: 'derived', min, max, formula, of, over };
    }
  }
}

/**
 * Every variable's value at turn 0, except that derived variables still hold a 0. The five budget
 * figures are the published ones, copied: working them out could miss a total in the last digit.
 */
function findStartValues(
  rawVariables: RawVariable[],
  variables: Variable[],
  voterGroups: VoterGroup[],
  effects: Effect[],
  policies: Policy[],
): number[] {
  const startValues = rawVariables.map((variable) => ('start' in variable ? variable.start : 0));
  for (const { approval } of voterGroups) {
    const variable = variables[approval] as OrdinaryVariable;
    // The file's figure is 50 plus the scenario's common shift; it is read from the file, so two groups may share it.
    const neutral = (rawVariables[approval] as { start: number }).start;
    startValues[approval] = findStartingApproval(approval, variable, neutral, effects, policies);
  }
  return startValues;
}

/** Builds one situation from whichever pair of levels the file gives. */
function buildSituation(situation: RawSituation, variableIndexes: Indexes): Situation {
  const { id, name, description = null } = situation;
  const shared = { id, name, description, reads: variableIndexes.get(situation.reads)! };
  return 'on_above' in situation
    ? { ...shared, onWhen: 'above', on: situation.on_above, off: situation.off_below }
    : { ...shared, onWhen: 'below', on: situation.on_below, off: situation.off_above };
}

/** Builds every effect row, in file order. */
function buildEffects(raw: RawScenario, variableIndexes: Indexes): Effect[] {
  const policyIndexes = indexIds(raw.policies);
  const situationIndexes = indexIds(raw.situations);
  return raw.effects.map((row) => {
    const source = findSource(raw, row.source, variableIndexes, policyIndexes, situationIndexes);
    return buildEffect(row, source, variableIndexes, raw.scenario.turns_per_year);
  });
}

/** The fields of an effect that follow from its source alone. */
type EffectSource = Pick<Effect, 'source' | 'readsLate' | 'sourceMin' | 'sourceMax'>;

/** Finds what a row's source is and the range it is scaled by. */
function findSource(
  raw: RawScenario,
  id: string,
  variableIndexes: Indexes,
  policyIndexes: Indexes,
  situationIndexes: Indexes,
): EffectSource {
  // The loader has refused every source without a range.
  const range = findSourceRange(raw, id) as { min: number; max: number };
  const bounds = { sourceMin: range.min, sourceMax: range.max };
  const situationIndex = situationIndexes.get(id);
  if (situationIndex !== undefined) {
    const source: Effect['source'] = { kind: 'situation', index: situationIndex };
    return { source, readsLate: true, ...bounds };
  }
  const policyIndex = policyIndexes.get(id);
  if (policyIndex !== undefined) {
    const source: Effect['source'] = { kind: 'policy', index: policyIndex };
    return { source, readsLate: false, ...bounds };
  }
  const index = variableIndexes.get(id)!;
  const { kind } = raw.variables[index]!;
  // These two kinds are filled in after the network has run, so a row sees last turn's figure.
  const readsLate = kind === 'accounting' || kind === 'derived';
  return { source: { kind: 'variable', index }, readsLate, ...bounds };
}

/** Builds one effect row; an empty duration or instant share counts as 0. */
function buildEffect(
  row: RawEffect,
  source: EffectSource,
  variableIndexes: Indexes,
  turnsPerYear: number,
): Effect {
  const { threshold, lag = 0, phase_in = 0, instant_share = 0 } = row;
  return {
    ...source,
    target: variableIndexes.get(row.target)!,
    weight: row.weight,
    curve: row.curve,
    // The loader allows a threshold on `threshold` rows only.
    threshold:
      threshold === undefined ? 0 : scaleToRange(threshold, source.sourceMin, source.sourceMax),
    lagTurns: monthsToTurns(lag, turnsPerYear),
    phaseInTurns: monthsToTurns(phase_in, turnsPerYear),
    instantShare: instant_share,
  };
}

/** Lists the voter groups of all layers, one layer after the other. */
function buildVoterGroups(voters: RawVoters, variableIndexes: Indexes): VoterGroup[] {
  return voters.layers.flatMap((layer) =>
    layer.groups.map(({ id, name, approval }) => ({
      id,
      name,
      layer: layer.id,
      approval: variableIndexes.get(approval)!,
    })),
  );
}

/** Builds the weight of each combination of voter groups. */
function buildCombinations(voters: RawVoters, voterGroups: VoterGroup[]): Combination[] {
  const groupIndexes = indexIds(voterGroups);
  return voters.combinations.map(({ groups, share }) => ({
    groups: groups.map((id) => groupIndexes.get(id)!),
    share,
  }));
}

/** Builds each path's series, one per external variable in file order. */
function buildPaths(raw: RawScenario): Path[] {
  const externals = raw.variables.filter((variable) => variable.kind === 'external');
  return raw.scenario.paths.map(({ id, chance, growth }) => ({
    id,
    chance,
    series: externals.map((driver) =>
      buildDriverSeries(
        driver.start,
        driver.growth_before_start,
        growth[driver.id]!,
        raw.scenario.turns_per_year,
      ),
    ),
  }));
}

/** Wires the budget to its variables and works out the lines that no policy covers. */
function buildBudget(
  { budget }: RawSettings,
  variableIndexes: Indexes,
  policies: Policy[],
  startValues: number[],
): BudgetSettings {
  const revenue = variableIndexes.get('revenue')!;
  const spending = variableIndexes.get('spending')!;
  const { debt_eroded_by } = budget;
  return {
    revenue,
    spending,
    interest: variableIndexes.get('interest')!,
    balance: variableIndexes.get('balance')!,
    debt: variableIndexes.get('debt')!,
    interestRate: variableIndexes.get(budget.interest_rate)!,
    otherRevenueFollows: variableIndexes.get(budget.other_revenue_follows)!,
    debtErodedBy: debt_eroded_by === undefined ? null : variableIndexes.get(debt_eroded_by)!,
    ...findOtherLines(policies, startValues, startValues[revenue]!, startValues[spending]!),
  };
}
