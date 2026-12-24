/**
 * Turns a finished run into the text of a CSV or JSON file, for pandas.
 *
 * Numbers are written exactly as JavaScript prints them, so that files can be compared across
 * machines. A figure that is not finite stops the write: it would otherwise pass as an empty or
 * `null` cell.
 */
import { findErosion } from '../sim/budget.ts';
import type { Effect, GameData, GameState, TurnRecord } from '../sim/model.ts';

/** The CSV columns that come before the scenario's own IDs. */
const TURN_COLUMNS = ['turn', 'capital', 'vote_share'];

/** Writes one row per turn, turn 0 first, with a column per policy, variable and situation. */
export function toRunCsv(data: GameData, state: GameState): string {
  const header = [
    ...TURN_COLUMNS,
    ...idsOf(data.policies),
    ...idsOf(data.variables),
    ...idsOf(data.situations),
  ];
  requireDistinctColumns(header);
  const rows = state.history.map((record) => {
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
  // No cell needs quoting: the loader only accepts IDs made of a-z, 0-9 and _.
  return [header, ...rows].map((cells) => `${cells.join(',')}\n`).join('');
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
  // Levels need no check: they come from the loaded data, not from arithmetic on this run.
  const figures: [string, number][] = [
    ['capital', record.capital],
    ['vote_share', record.voteShare],
    ...record.values.map((value, i): [string, number] => [data.variables[i]!.id, value]),
    ...record.contributions.map((value, i): [string, number] => {
      const { source, target } = nameEnds(data, data.effects[i]!);
      return [`contribution of ${source} to ${target}`, value];
    }),
  ];
  for (const [column, value] of figures) {
    if (!Number.isFinite(value)) {
      throw new Error(`Turn ${record.turn}, column "${column}": the value is ${value}`);
    }
  }
}
