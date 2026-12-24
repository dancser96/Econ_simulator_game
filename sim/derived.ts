/**
 * Figures worked out from other variables at the end of a turn, such as debt as a share of GDP.
 *
 * Each has one named formula; a new formula is one more entry in `FORMULAS`. The `!` after a list
 * lookup tells the type checker that the entry exists; the load step has checked every index, and
 * that every `share` names what it is a share of.
 */
import type { DerivedVariable, FormulaName, GameData, Path } from './model.ts';

/** Works out one derived variable from this turn's values and the drawn path. */
type Formula = (
  variable: DerivedVariable,
  values: number[],
  data: GameData,
  path: Path,
  turn: number,
) => number;

/** One function per formula name. */
const FORMULAS: Record<FormulaName, Formula> = {
  /** One variable as a percent of another. */
  share: (variable: DerivedVariable, values: number[]): number =>
    (values[variable.of]! / values[variable.over!]!) * 100,
  /** An outside driver's change in percent against the same turn a year earlier. */
  yearly_growth: (
    variable: DerivedVariable,
    values: number[],
    data: GameData,
    path: Path,
    turn: number,
  ): number => {
    const series = path.series[data.externals.indexOf(variable.of)]!;
    // The series starts a year before the game, so `turn` alone points one year back.
    return (series[turn + data.turnsPerYear]! / series[turn]! - 1) * 100;
  },
};

/** Returns a copy of `values` with every derived variable filled in, in list order. */
export function computeDerived(
  data: GameData,
  values: number[],
  path: Path,
  turn: number,
): number[] {
  const newValues = [...values];
  for (const [index, variable] of data.variables.entries()) {
    if (variable.kind === 'derived') {
      newValues[index] = FORMULAS[variable.formula](variable, newValues, data, path, turn);
    }
  }
  return newValues;
}
