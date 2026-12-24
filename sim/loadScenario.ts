/** The one entry point for loading: the text of a scenario's files in, game data out. */
import { buildGameData } from './buildGameData.ts';
import { DUST, showNumber } from './findings.ts';
import type { ExternalVariable, GameData, ScenarioFiles } from './model.ts';
import { readScenario } from './readScenario.ts';

/** Loads a scenario; throws one error that lists every problem in the files. */
export function loadScenario(files: ScenarioFiles): { data: GameData; warnings: string[] } {
  const { raw, warnings } = readScenario(files);
  const data = buildGameData(raw);
  return {
    data,
    warnings: [...warnings, ...warnNegativeRemainders(data), ...warnDriversOutOfRange(data)],
  };
}

/** Warns when the policies alone come to more than a published total. */
function warnNegativeRemainders({ budget, startValues }: GameData): string[] {
  const { otherRevenue, otherSpending } = budget;
  const revenue = startValues[budget.revenue]!;
  const spending = startValues[budget.spending]!;
  const warnings: string[] = [];
  if (otherRevenue < -DUST) {
    warnings.push(
      `variables.yaml, revenue: the policies bring in more than the published revenue, ${showNumber(revenue - otherRevenue)} against ${showNumber(revenue)}`,
    );
  }
  if (otherSpending < -DUST) {
    warnings.push(
      `variables.yaml, spending: the policies cost more than the published spending, ${showNumber(spending - otherSpending)} against ${showNumber(spending)}`,
    );
  }
  return warnings;
}

/** Warns when a path takes an outside driver out of its range, once per path and driver. */
function warnDriversOutOfRange(data: GameData): string[] {
  const warnings: string[] = [];
  for (const path of data.paths) {
    for (const [driver, index] of data.externals.entries()) {
      const { id, min, max } = data.variables[index] as ExternalVariable;
      // Turn 0 to the election; the series starts a year earlier and may run on after the term.
      const firstTurn = data.turnsPerYear;
      const played = path.series[driver]!.slice(firstTurn, firstTurn + data.termTurns + 1);
      const furthest = findFurthestOutside(played, min, max);
      if (furthest !== null) {
        warnings.push(
          `scenario.yaml, path "${path.id}": the growth figures take "${id}" to ${showNumber(furthest)}, outside its range of ${min} to ${max} in variables.yaml; effect rows that read it stop responding there`,
        );
      }
    }
  }
  return warnings;
}

/** Finds the value that lies furthest outside a range, or null if all are inside. */
function findFurthestOutside(values: number[], min: number, max: number): number | null {
  let furthest: number | null = null;
  let distance = DUST;
  for (const value of values) {
    const outside = Math.max(min - value, value - max);
    if (outside > distance) {
      furthest = value;
      distance = outside;
    }
  }
  return furthest;
}
