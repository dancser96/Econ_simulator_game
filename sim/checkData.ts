/**
 * The checks across fields and files, on data whose shape is already right.
 *
 * One function per file; voter groups are in `checkVoters.ts`, effect rows in `checkEffects.ts`.
 * An error is something the sim cannot run with; a warning is something that is probably not what
 * the author meant.
 */
import { monthsBetween } from './calendar.ts';
import { checkEffects } from './checkEffects.ts';
import { checkVoters } from './checkVoters.ts';
import { DUST, requireOrdinary, requireUniqueIds, showNumber, warnPartTurns } from './findings.ts';
import type { Findings, FilePlaces } from './findings.ts';
import type { RawChoicePolicy, RawNumericPolicy, RawScenario } from './schema.ts';

const ACCOUNTING_IDS = ['revenue', 'spending', 'interest', 'balance', 'debt'];

/** Runs every cross-check and returns the errors and the warnings. */
export function checkData(
  raw: RawScenario,
  filePlaces: FilePlaces,
): { problems: string[]; warnings: string[] } {
  const findings: Findings = { raw, filePlaces, problems: [], warnings: [] };
  checkSharedIds(findings);
  checkScenario(findings);
  checkVariables(findings);
  checkPolicies(findings);
  checkVoters(findings);
  checkSituations(findings);
  checkEffects(findings);
  // The totals look up variables by ID, which is only safe once everything above is right.
  if (findings.problems.length === 0) checkPublishedTotals(findings);
  return { problems: findings.problems, warnings: findings.warnings };
}

/** Checks that no two variables, policies or situations share an ID: effect rows name all three. */
function checkSharedIds(findings: Findings): void {
  const { raw, filePlaces } = findings;
  requireUniqueIds(findings, [
    ...raw.variables.map(({ id }, i) => ({ id, place: filePlaces['variables.yaml']([i, 'id']) })),
    ...raw.policies.map(({ id }, i) => ({ id, place: filePlaces['policies.yaml']([i, 'id']) })),
    ...raw.situations.map(({ id }, i) => ({ id, place: filePlaces['situations.yaml']([i, 'id']) })),
  ]);
}

/** Checks political capital, the variables the settings name and the paths of the outside drivers. */
function checkScenario(findings: Findings): void {
  const { raw, problems } = findings;
  const { capital, share_of, budget, paths } = raw.scenario;
  const place = findings.filePlaces['scenario.yaml'];
  if (capital.start > capital.cap) {
    findings.warnings.push(
      `${place(['capital', 'start'])}: ${capital.start} is above the cap of ${capital.cap}`,
    );
  }
  requireOrdinary(findings, share_of, place(['share_of']));
  for (const field of ['interest_rate', 'other_revenue_follows'] as const) {
    requireOrdinary(findings, budget[field], place(['budget', field]));
  }
  if (budget.debt_eroded_by !== undefined) {
    requireOrdinary(findings, budget.debt_eroded_by, place(['budget', 'debt_eroded_by']));
  }

  requireUniqueIds(
    findings,
    paths.map(({ id }, i) => ({ id, place: place(['paths', i, 'id']) })),
  );
  const chances = paths.reduce((sum, path) => sum + path.chance, 0);
  if (Math.abs(chances - 1) > DUST) {
    problems.push(`${place(['paths'])}: the chances add up to ${showNumber(chances)}, expected 1`);
  }

  checkGrowth(findings);
}

/** Checks each path's yearly figures: which drivers, how many years, and the same first year. */
function checkGrowth({ raw, filePlaces, problems, warnings }: Findings): void {
  const { paths, term_years } = raw.scenario;
  const externals = raw.variables.filter(({ kind }) => kind === 'external').map(({ id }) => id);
  paths.forEach(({ id: pathId, growth }, i) => {
    /** Names a driver's list of figures on this path. */
    const placeOf = (id: string): string => filePlaces['scenario.yaml'](['paths', i, 'growth', id]);
    for (const id of Object.keys(growth).filter((key) => !externals.includes(key))) {
      problems.push(`${placeOf(id)}: "${id}" is not an external variable`);
    }
    for (const id of externals) {
      const figures = growth[id] ?? [];
      const count = `expected ${term_years} yearly figures, got ${figures.length}`;
      if (figures.length < term_years) problems.push(`${placeOf(id)}: ${count}`);
      if (figures.length > term_years) warnings.push(`${placeOf(id)}: ${count}`);

      // A different first year would tell the player which path was drawn.
      const [first] = figures;
      const expected = paths[0]?.growth[id]?.[0];
      if (first !== undefined && expected !== undefined && first !== expected) {
        problems.push(
          `${placeOf(id)}: path "${pathId}" starts "${id}" with ${first}, but path "${paths[0]?.id}" with ${expected}`,
        );
      }
    }
  });
}

/** Checks ranges, starting figures, key figures, formulas and the five accounting variables. */
function checkVariables(findings: Findings): void {
  const { raw, problems, warnings } = findings;
  const place = findings.filePlaces['variables.yaml'];
  raw.variables.forEach((variable, i) => {
    const { min, max } = variable;
    if (min !== undefined && max !== undefined) {
      checkRange(findings, { min, max }, place([i, 'min']));
    }
    if (variable.kind === 'ordinary' || variable.kind === 'external') {
      checkInside(findings, variable.start, variable, place([i, 'start']));
    }
    if (variable.key && variable.theme === undefined) {
      warnings.push(`${place([i, 'key'])}: a key figure without a theme is in no list of figures`);
    }
    if (variable.kind === 'accounting' && !ACCOUNTING_IDS.includes(variable.id)) {
      problems.push(
        `${place([i, 'id'])}: an accounting variable is one of ${ACCOUNTING_IDS.join(', ')}, got "${variable.id}"`,
      );
    }
    if (variable.kind === 'derived') {
      checkFormulaInput(findings, variable.of, place([i, 'of']), variable.formula);
      if (variable.formula === 'share') {
        checkFormulaInput(findings, variable.over, place([i, 'over']), variable.formula);
        warnZeroDivisor(findings, variable.over, place([i, 'over']));
      }
    }
  });
  for (const id of ACCOUNTING_IDS) {
    if (!raw.variables.some((variable) => variable.kind === 'accounting' && variable.id === id)) {
      problems.push(`${place([])}: the accounting variable "${id}" is missing`);
    }
  }
}

/** Checks that a formula's input exists, and is an outside driver where the formula needs one. */
function checkFormulaInput(
  { raw, problems }: Findings,
  id: string,
  place: string,
  formula: 'share' | 'yearly_growth',
): void {
  const input = raw.variables.find((variable) => variable.id === id);
  if (!input) {
    problems.push(`${place}: unknown ID "${id}"`);
  } else if (input.kind === 'derived') {
    // Derived figures are filled in list order, so one could read another before it is updated.
    problems.push(`${place}: a formula cannot read another derived variable, "${id}"`);
  } else if (formula === 'yearly_growth' && input.kind !== 'external') {
    problems.push(`${place}: yearly_growth needs an external variable, "${id}" is ${input.kind}`);
  }
}

/** Warns about a share of something that may reach zero. */
function warnZeroDivisor({ raw, warnings }: Findings, id: string, place: string): void {
  const min = raw.variables.find((variable) => variable.id === id)?.min;
  if (min === undefined || min <= 0) {
    warnings.push(`${place}: may divide by zero, "${id}" has no min above 0`);
  }
}

/** Reports a lowest value that is not below the highest. */
function checkRange(
  { problems }: Findings,
  { min, max }: { min: number; max: number },
  place: string,
): void {
  if (min >= max) problems.push(`${place}: ${min} is not below the max of ${max}`);
}

/** Reports a value outside its range. */
function checkInside(
  { problems }: Findings,
  value: number,
  { min, max }: { min: number; max: number },
  place: string,
): void {
  if (value < min || value > max) {
    problems.push(`${place}: ${value} is outside the range ${min} to ${max}`);
  }
}

/** Checks every policy's levels, its history and, for a tax, the variables it works on. */
function checkPolicies(findings: Findings): void {
  const { raw, problems } = findings;
  const place = findings.filePlaces['policies.yaml'];
  raw.policies.forEach((policy, i) => {
    if ('choices' in policy) checkChoiceLevels(findings, policy, i);
    else checkNumericLevels(findings, policy, i);

    if (policy.kind === 'tax') {
      requireOrdinary(findings, policy.base, place([i, 'base']));
      requireOrdinary(findings, policy.collected_share, place([i, 'collected_share']));
    }
    if (policy.was) {
      const untilPlace = place([i, 'was', 'until']);
      const months = monthsBetween(policy.was.until, raw.scenario.start);
      if (months <= 0) {
        problems.push(
          `${untilPlace}: "${policy.was.until}" is not before the start, "${raw.scenario.start}"`,
        );
      }
      warnPartTurns(findings, months, untilPlace);
    }
  });
}

/** Checks a numeric policy's range, its levels and whether its steps meet the starting level. */
function checkNumericLevels(findings: Findings, policy: RawNumericPolicy, i: number): void {
  const place = findings.filePlaces['policies.yaml'];
  checkRange(findings, policy, place([i, 'min']));
  checkInside(findings, policy.start, policy, place([i, 'start']));
  checkInside(findings, policy.neutral, policy, place([i, 'neutral']));
  if (policy.was) checkInside(findings, policy.was.level, policy, place([i, 'was', 'level']));

  const steps = (policy.start - policy.min) / policy.step;
  if (Math.abs(steps - Math.round(steps)) > DUST) {
    findings.warnings.push(
      `${place([i, 'start'])}: ${policy.start} cannot be reached from ${policy.min} in steps of ${policy.step}`,
    );
  }
}

/** Checks that a policy's choices are distinct and that its levels name one of them. */
function checkChoiceLevels(findings: Findings, policy: RawChoicePolicy, i: number): void {
  const place = findings.filePlaces['policies.yaml'];
  requireUniqueIds(
    findings,
    policy.choices.map(({ id }, j) => ({ id, place: place([i, 'choices', j, 'id']) })),
  );
  const levels = [
    { level: policy.start, path: [i, 'start'] },
    { level: policy.neutral, path: [i, 'neutral'] },
    ...(policy.was ? [{ level: policy.was.level, path: [i, 'was', 'level'] }] : []),
  ];
  for (const { level, path } of levels) {
    if (!policy.choices.some((choice) => choice.id === level)) {
      findings.problems.push(`${place(path)}: unknown choice "${level}"`);
    }
  }
}

/** Checks what each situation reads and that it switches off on the right side of its on level. */
function checkSituations({ raw, filePlaces, problems, warnings }: Findings): void {
  raw.situations.forEach((situation, i) => {
    const place = filePlaces['situations.yaml'];
    if (!raw.variables.some(({ id }) => id === situation.reads)) {
      problems.push(`${place([i, 'reads'])}: unknown ID "${situation.reads}"`);
    }
    const isAbove = 'on_above' in situation;
    const on = isAbove ? situation.on_above : situation.on_below;
    const off = isAbove ? situation.off_below : situation.off_above;
    const onPlace = place([i, isAbove ? 'on_above' : 'on_below']);
    if (on === off) {
      warnings.push(`${onPlace}: the on level equals the off level, ${on}`);
    } else if (on < off === isAbove) {
      problems.push(`${onPlace}: ${on} is on the wrong side of the off level, ${off}`);
    }
  });
}

/** Warns if the published budget figures do not fit each other. */
function checkPublishedTotals({ raw, filePlaces, warnings }: Findings): void {
  /** Reads a variable's starting figure. */
  const startOf = (id: string): number => {
    // Only run without problems, so the variable exists and has a starting figure.
    return (raw.variables.find((candidate) => candidate.id === id) as { start: number }).start;
  };
  /** Names the line of a variable's starting figure. */
  const placeOf = (id: string): string =>
    filePlaces['variables.yaml']([
      raw.variables.findIndex((variable) => variable.id === id),
      'start',
    ]);
  const revenue = startOf('revenue');
  const spending = startOf('spending');
  const interest = startOf('interest');
  const balance = startOf('balance');

  const expectedInterest = (startOf(raw.scenario.budget.interest_rate) / 100) * startOf('debt');
  if (Math.abs(interest - expectedInterest) > 0.001 * Math.abs(expectedInterest)) {
    warnings.push(
      `${placeOf('interest')}: ${interest} is not the interest rate times the debt, ${showNumber(expectedInterest)}`,
    );
  }
  const expectedBalance = revenue - spending - interest;
  if (Math.abs(balance - expectedBalance) > 0.001 * Math.abs(revenue)) {
    warnings.push(
      `${placeOf('balance')}: ${balance} is not revenue minus spending minus interest, ${showNumber(expectedBalance)}`,
    );
  }
}
