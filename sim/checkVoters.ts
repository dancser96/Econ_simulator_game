/**
 * The checks on `voters.yaml`: known approval variables, and one share of adults for every
 * combination of one group per layer.
 */
import { DUST, requireOrdinary, requireUniqueIds, showNumber } from './findings.ts';
import type { Findings } from './findings.ts';

/** Checks the groups, and that every combination of one group per layer has exactly one share. */
export function checkVoters(findings: Findings): void {
  const { layers, combinations } = findings.raw.voters;
  const place = findings.filePlaces['voters.yaml'];
  requireUniqueIds(
    findings,
    layers.map(({ id }, i) => ({ id, place: place(['layers', i, 'id']) })),
  );
  requireUniqueIds(
    findings,
    layers.flatMap(({ groups }, i) =>
      groups.map(({ id }, j) => ({ id, place: place(['layers', i, 'groups', j, 'id']) })),
    ),
  );
  layers.forEach(({ groups }, i) =>
    groups.forEach(({ approval }, j) =>
      requireOrdinary(findings, approval, place(['layers', i, 'groups', j, 'approval'])),
    ),
  );
  checkCombinations(findings);

  const total = combinations.reduce((sum, { share }) => sum + share, 0);
  if (Math.abs(total - 100) > 0.2 + DUST) {
    findings.warnings.push(
      `${place(['combinations'])}: the shares add up to ${showNumber(total)}, not 100`,
    );
  }
}

/** Reports share rows that are not one group per layer, and repeated or missing combinations. */
function checkCombinations({ raw, filePlaces, problems }: Findings): void {
  const layers = raw.voters.layers.map(({ groups }) => groups.map(({ id }) => id));
  // Every combination, grown layer by layer (itertools.product in Python).
  const missing = new Set(
    layers
      .reduce<string[][]>(
        (combinations, groups) =>
          combinations.flatMap((start) => groups.map((group) => [...start, group])),
        [[]],
      )
      .map((combination) => combination.join(' + ')),
  );
  const seen = new Set<string>();
  raw.voters.combinations.forEach(({ groups }, i) => {
    const place = filePlaces['voters.yaml'](['combinations', i, 'groups']);
    // In the order of the layers, so that the order within a row does not matter.
    const key = layers.map((layer) => groups.filter((id) => layer.includes(id))).flat();
    const name = key.join(' + ');
    const unknown = groups.filter((id) => !layers.flat().includes(id));
    if (unknown.length > 0) {
      problems.push(`${place}: unknown ID "${unknown.join('", "')}"`);
    } else if (seen.has(name)) {
      problems.push(`${place}: repeated combination "${name}"`);
    } else if (!missing.delete(name)) {
      problems.push(`${place}: expected one group per layer, got "${groups.join(' + ')}"`);
    }
    seen.add(name);
  });
  for (const name of missing) {
    problems.push(`${filePlaces['voters.yaml'](['combinations'])}: missing combination "${name}"`);
  }
}
