/**
 * Turns a finished run into the text of a CSV or JSON file, or into one row of a batch's results,
 * for pandas.
 *
 * Numbers are written exactly as JavaScript prints them, so that files can be compared across
 * machines. A figure that is not finite stops the write: it would otherwise pass as an empty or
 * `null` cell.
 */
import { findErosion } from '../sim/budget.ts';
import { hasWon } from '../sim/election.ts';
import type { Effect, GameData, GameState, TurnRecord } from '../sim/model.ts';
import type { PricedChange } from '../sim/plan.ts';
import type { Plan, PlayedPlan } from './playPlan.ts';

/** The CSV columns that come before the scenario's own IDs. */
const TURN_COLUMNS = ['turn', 'capital', 'vote_share'];

/** The header of the batch's results. */
export const RESULT_COLUMNS = ['id', 'path', 'seed', 'vote_share', 'won', 'changes', 'skipped'];

/** Writes one row per turn, turn 0 first, with a column per policy, variable and situation. */
export function toRunCsv(data: GameData, state: GameState): string {
  // No cell needs quoting: the loader only accepts IDs made of a-z, 0-9 and _.
  return [listTurnColumns(data), ...listTurnRows(data, state)]
    .map((cells) => `${cells.join(',')}\n`)
    .join('');
}

/** Lists the columns of the per-turn rows: the turn's own, then the scenario's IDs. */
export function listTurnColumns(data: GameData): string[] {
  const columns = [
    ...TURN_COLUMNS,
    ...idsOf(data.policies),
    ...idsOf(data.variables),
    ...idsOf(data.situations),
  ];
  requireDistinctColumns(columns);
  return columns;
}

/** Lists the cells of every turn of a game, turn 0 first. */
export function listTurnRows(data: GameData, state: GameState): (string | number)[][] {
  return state.history.map((record) => {
    requireFinite(data, record);
    return [
      record.turn,
      record.capital,
      record.voteShare,
      ...levelsOf(data, record),
      ...record.values,
      ...record.situationsOn.map((on) => (on ? 1 : 0)),
    ];
  });
}

/** Writes one game as one row of the batch's results, without the line end. */
export function toResultRow(data: GameData, plan: Plan, played: PlayedPlan): string {
  const { state, made, skipped } = played;
  for (const record of state.history) requireFinite(data, record);
  const { voteShare } = state.history.at(-1)!;
  const won = hasWon(voteShare) ? 1 : 0;
  // No cell needs quoting: a plan's ID may not hold a comma, and the other texts are IDs.
  return [
    plan.id,
    plan.path,
    state.seed,
    voteShare,
    won,
    describeChanges(made),
    describeChanges(skipped),
  ].join(',');
}

/** Writes a game's changes as `turn:policy:to:cost`, separated by bars. */
function describeChanges(turns: PricedChange[][]): string {
  return turns
    .flatMap((changes, i) =>
      changes.map(({ policy, to, cost }) => `${i + 1}:${policy}:${to}:${cost}`),
    )
    .join('|');
}

/** Writes the whole run, with the ID lists that the per-turn lists are parallel to. */
export function toRunJson(data: GameData, state: GameState, warnings: string[]): string {
  const turns = state.history.map((record, turn) => {
    requireFinite(data, record);
    const openingDebt = state.history[turn - 1]?.values[data.budget.debt];
    return {
      turn: record.turn,
      capital: record.capital,
      voteShare: record.voteShare,
      levels: levelsOf(data, record),
      values: record.values,
      // Per year, like the other money; null at turn 0, which has no opening debt.
      debtErosion: openingDebt === undefined ? null : findErosion(data, record.values, openingDebt),
      situationsOn: record.situationsOn,
      contributions: record.contributions,
    };
  });
  const run = {
    scenario: data.name,
    seed: state.seed,
    path: data.paths[state.path]!.id,
    turnsPerYear: data.turnsPerYear,
    warnings,
    policies: idsOf(data.policies),
    variables: idsOf(data.variables),
    situations: idsOf(data.situations),
    effects: data.effects.map((effect) => nameEnds(data, effect)),
    actions: state.actions,
    turns,
  };
  return `${JSON.stringify(run, null, 2)}\n`;
}

/** Lists the IDs of entities, in file order. */
function idsOf(entities: { id: string }[]): string[] {
  return entities.map(({ id }) => id);
}

/** Lists what each policy is set to: its level, or the choice's ID if it has named choices. */
function levelsOf(data: GameData, record: TurnRecord): (number | string)[] {
  return data.policies.map((policy, i) => {
    const position = policy.positions[record.places[i]!]!;
    return position.choiceId ?? position.level;
  });
}

/** Names the two ends of an effect row by their IDs. */
function nameEnds(data: GameData, effect: Effect): { source: string; target: string } {
  const sources = {
    policy: data.policies,
    variable: data.variables,
    situation: data.situations,
  };
  return {
    source: sources[effect.source.kind][effect.source.index]!.id,
    target: data.variables[effect.target]!.id,
  };
}

/** Refuses a scenario ID that repeats a turn column: pandas would rename one of the two. */
function requireDistinctColumns(header: string[]): void {
  const repeated = header.find((column, i) => header.indexOf(column) !== i);
  if (repeated !== undefined) {
    throw new Error(`Two CSV columns would be named "${repeated}"; rename that ID in the scenario`);
  }
}

/** Throws, naming the turn and the column, if any figure of a turn is not a finite number. */
function requireFinite(data: GameData, record: TurnRecord): void {
  /** Throws if a figure is not finite; the name is a function, so that good figures build none. */
  const check = (value: number, nameColumn: () => string): void => {
    if (Number.isFinite(value)) return;
    throw new Error(`Turn ${record.turn}, column "${nameColumn()}": the value is ${value}`);
  };
  // Levels need no check: they come from the loaded data, not from arithmetic on this run.
  check(record.capital, () => 'capital');
  check(record.voteShare, () => 'vote_share');
  record.values.forEach((value, i) => check(value, () => data.variables[i]!.id));
  record.contributions.forEach((value, i) =>
    check(value, () => {
      const { source, target } = nameEnds(data, data.effects[i]!);
      return `contribution of ${source} to ${target}`;
    }),
  );
}
