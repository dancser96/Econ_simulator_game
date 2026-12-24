/**
 * The checks on `effects.csv` that need more than one cell or another file: known IDs, a source
 * that can be scaled, thresholds, delays, repeated rows and loops within one turn.
 */
import { findLoop } from './dependencyOrder.ts';
import { requireOrdinary, warnPartTurns } from './findings.ts';
import type { Findings } from './findings.ts';
import type { RawEffect, RawScenario } from './schema.ts';

/** Checks every effect row, and the network they form together. */
export function checkEffects(findings: Findings): void {
  for (const effect of findings.raw.effects) {
    requireOrdinary(findings, effect.target, describeCell(effect, 'target'));
    checkSource(findings, effect);
    checkDelays(findings, effect);
  }
  checkRepeatedRows(findings);
  checkSameTurnLoop(findings);
}

/**
 * Lists the pairs `[source, target]`, as positions in `raw.variables`, where the target reads the
 * source as it stands in the same turn. Such pairs decide the order of computing.
 */
export function listSameTurnEdges(raw: RawScenario): [number, number][] {
  const ordinaryIds = raw.variables.map(({ id, kind }) => (kind === 'ordinary' ? id : null));
  return raw.effects
    .filter(isSameTurn)
    .map(({ source, target }): [number, number] => [
      ordinaryIds.indexOf(source),
      ordinaryIds.indexOf(target),
    ])
    .filter(([source, target]) => source >= 0 && target >= 0);
}

/** True for a row of which at least a part arrives in the turn its source moves. */
function isSameTurn({ lag = 0, instant_share = 0 }: RawEffect): boolean {
  return lag === 0 || instant_share > 0;
}

/** Names a cell, such as `effects.csv, row 7, target`. */
function describeCell(effect: RawEffect, column: keyof RawEffect): string {
  return `effects.csv, row ${effect.row}, ${column}`;
}

/** Checks that the source exists and has a range to scale it by, and that the threshold fits. */
function checkSource(findings: Findings, effect: RawEffect): void {
  const { problems, raw } = findings;
  const range = findSourceRange(raw, effect.source);
  if (range === 'unknown') {
    problems.push(`${describeCell(effect, 'source')}: unknown ID "${effect.source}"`);
  } else if (range === 'unscaled') {
    problems.push(
      `${describeCell(effect, 'source')}: "${effect.source}" needs a min and a max to be a source`,
    );
  }
  checkThreshold(findings, effect, typeof range === 'string' ? null : range);
}

/** Finds the values between which a source is scaled to 0–1, or says why there are none. */
export function findSourceRange(
  raw: RawScenario,
  id: string,
): { min: number; max: number } | 'unknown' | 'unscaled' {
  if (raw.situations.some((situation) => situation.id === id)) return { min: 0, max: 1 };
  const policy = raw.policies.find((candidate) => candidate.id === id);
  if (policy && 'choices' in policy) return { min: 0, max: policy.choices.length - 1 };
  const entity = policy ?? raw.variables.find((candidate) => candidate.id === id);
  if (!entity) return 'unknown';
  const { min, max } = entity;
  return min === undefined || max === undefined ? 'unscaled' : { min, max };
}

/** Checks that a threshold is given exactly on `threshold` rows, and inside the source's range. */
function checkThreshold(
  { problems }: Findings,
  { curve, threshold, ...effect }: RawEffect,
  range: { min: number; max: number } | null,
): void {
  const place = `effects.csv, row ${effect.row}, threshold`;
  if (curve !== 'threshold') {
    if (threshold !== undefined) {
      problems.push(`${place}: only the threshold curve takes one, got ${threshold} on "${curve}"`);
    }
  } else if (threshold === undefined) {
    problems.push(`${place}: missing, and the curve is "threshold"`);
  } else if (range && (threshold < range.min || threshold >= range.max)) {
    problems.push(
      `${place}: expected at least ${range.min} and below ${range.max}, got ${threshold}`,
    );
  }
}

/** Warns about durations that fall between turns and an instant share with nothing to split. */
function checkDelays(findings: Findings, effect: RawEffect): void {
  const { lag = 0, phase_in = 0, instant_share = 0 } = effect;
  warnPartTurns(findings, lag, describeCell(effect, 'lag'));
  warnPartTurns(findings, phase_in, describeCell(effect, 'phase_in'));
  if (instant_share > 0 && lag === 0 && phase_in === 0) {
    findings.warnings.push(
      `${describeCell(effect, 'instant_share')}: ${instant_share} does nothing without a lag or a phase-in`,
    );
  }
}

/** Warns about rows that are the same in every column but the notes. */
function checkRepeatedRows({ raw, warnings }: Findings): void {
  const firstRows = new Map<string, number>();
  for (const effect of raw.effects) {
    const content = JSON.stringify({ ...effect, row: null, notes: null });
    const firstRow = firstRows.get(content);
    if (firstRow === undefined) {
      firstRows.set(content, effect.row);
    } else {
      warnings.push(
        `effects.csv, row ${effect.row}: identical to row ${firstRow} ("${effect.source}" to "${effect.target}")`,
      );
    }
  }
}

/** Reports a loop in which every variable would need the others' value of the same turn. */
function checkSameTurnLoop({ raw, problems }: Findings): void {
  const loop = findLoop(raw.variables.length, listSameTurnEdges(raw));
  if (!loop) return;
  const ids = [...loop, ...loop.slice(0, 1)].map((index) => raw.variables[index]?.id);
  const row = raw.effects.find(
    (effect) => isSameTurn(effect) && effect.source === ids[0] && effect.target === ids[1],
  )?.row;
  problems.push(
    `effects.csv, row ${row}: same-turn loop ${ids.join(' → ')}; one of its rows needs a lag and no instant share`,
  );
}
