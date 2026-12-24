/**
 * What the cross-checks share: the scenario being checked, the lists they write to, and the few
 * checks that more than one file needs.
 */
import { isWholeTurns } from './calendar.ts';
import type { DescribePlace } from './parseFiles.ts';
import type { RawScenario } from './schema.ts';

/** Absorbs floating-point dust in sums and divisions of data figures. */
export const DUST = 1e-6;

/** The YAML files of a scenario. */
export type YamlFileName =
  'scenario.yaml' | 'variables.yaml' | 'policies.yaml' | 'voters.yaml' | 'situations.yaml';

/** Per YAML file: the function that names a field by its line. */
export type FilePlaces = Record<YamlFileName, DescribePlace>;

/** A scenario under check. The checks add to `problems` and `warnings`. */
export interface Findings {
  raw: RawScenario;
  filePlaces: FilePlaces;
  problems: string[];
  warnings: string[];
}

/** Shows a computed number in a message, without floating-point dust. */
export function showNumber(value: number): string {
  return String(Number(value.toFixed(6)));
}

/** Reports an ID that is not a variable of kind `ordinary`; `place` says where it was named. */
export function requireOrdinary(findings: Findings, id: string, place: string): void {
  const variable = findings.raw.variables.find((candidate) => candidate.id === id);
  if (!variable) {
    findings.problems.push(`${place}: unknown ID "${id}"`);
  } else if (variable.kind !== 'ordinary') {
    findings.problems.push(`${place}: "${id}" is not an ordinary variable (${variable.kind})`);
  }
}

/** Reports every entry whose ID an earlier entry already has. */
export function requireUniqueIds(
  findings: Findings,
  entries: { id: string; place: string }[],
): void {
  const firstPlaces = new Map<string, string>();
  for (const { id, place } of entries) {
    const firstPlace = firstPlaces.get(id);
    if (firstPlace === undefined) firstPlaces.set(id, place);
    else findings.problems.push(`${place}: duplicate ID "${id}", also at ${firstPlace}`);
  }
}

/** Warns about a duration that is not a whole number of turns. */
export function warnPartTurns(findings: Findings, months: number, place: string): void {
  const turnsPerYear = findings.raw.scenario.turns_per_year;
  if (!isWholeTurns(months, turnsPerYear)) {
    findings.warnings.push(
      `${place}: ${months} months is not a whole number of turns at ${turnsPerYear} turns a year`,
    );
  }
}
