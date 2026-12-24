/**
 * A game from its start to the election, one turn at a time.
 *
 * Nothing is changed in place: each turn returns a new state, so an earlier one stays valid.
 * The `!` after a list lookup tells the type checker that the entry exists; the load step has
 * checked every index.
 */
import { computeBudget } from './budget.ts';
import { chargeChanges, earnCapital } from './capital.ts';
import { computeDerived } from './derived.ts';
import { computeNetwork } from './effects.ts';
import { estimateVote } from './election.ts';
import type {
  BudgetFigures,
  BudgetSettings,
  GameData,
  GameState,
  Path,
  PolicyChange,
  TurnRecord,
} from './model.ts';
import { createRandom, drawPath } from './random.ts';
import { switchSituations } from './situations.ts';

/** Starts a game: draws the path of the outside drivers and records turn 0. */
export function startGame(data: GameData, seed: number): GameState {
  const chances = data.paths.map(({ chance }) => chance);
  const { index: path, state: random } = drawPath(chances, createRandom(seed));
  const allOff = data.situations.map((): boolean => false);
  const start: TurnRecord = {
    turn: 0,
    places: data.policies.map(({ startPosition }) => startPosition),
    values: data.startValues,
    situationsOn: switchSituations(data, data.startValues, allOff),
    contributions: data.effects.map((): number => 0),
    capital: data.capital.start,
    voteShare: estimateVote(data, data.startValues),
  };
  return { seed, random, path, history: [start], actions: [] };
}

/** Says whether the whole term has been played. */
export function isOver(data: GameData, state: GameState): boolean {
  // The history also holds turn 0, which is not a played turn.
  return state.history.length - 1 >= data.termTurns;
}

/** Plays one turn with the player's changes and returns the state after it. */
export function advanceTurn(data: GameData, state: GameState, changes: PolicyChange[]): GameState {
  if (isOver(data, state)) {
    throw new Error(`The game is over: all ${data.termTurns} turns have been played`);
  }
  const { history } = state;
  const last = history[history.length - 1]!;
  const turn = history.length;
  const path = data.paths[state.path]!;

  // 1. The player's changes come first, so that they act in the turn they are made.
  const { places, spent } = chargeChanges(data, last.places, changes, last.capital);
  // 2. The outside drivers depend on nothing inside the country, and the network reads them.
  const opening = setExternals(data, last.values, path, turn);
  // 3. The network, because the budget needs this turn's tax bases and interest rate.
  const network = computeNetwork(data, history, places, opening);
  // 4. Money, with interest on the debt the turn opened with.
  const openingDebt = last.values[data.budget.debt]!;
  const figures = computeBudget(data, network.values, places, turn, openingDebt);
  const withBudget = setBudgetFigures(data.budget, network.values, figures);
  // 5. The derived figures, which are worked out from the budget and the network.
  const values = computeDerived(data, withBudget, path, turn);
  // 6. The situations, which may watch any figure, so all of them must be final.
  const situationsOn = switchSituations(data, values, last.situationsOn);
  // 7. The vote, as if the election were held at the end of this turn.
  const voteShare = estimateVote(data, values);
  // 8. New capital comes last: it can be spent from the next turn on.
  const capital = earnCapital(last.capital, spent, data.capital);

  const { contributions } = network;
  const record = { turn, places, values, situationsOn, contributions, capital, voteShare };
  return {
    ...state,
    history: [...history, record],
    // Copies of the change objects, so that a caller who later edits its own list or one of the
    // changes in it does not alter what was recorded.
    actions: [...state.actions, changes.map((change) => ({ ...change }))],
  };
}

/** Returns a copy of `values` with each outside driver at its figure for `turn`. */
function setExternals(data: GameData, values: number[], path: Path, turn: number): number[] {
  const newValues = [...values];
  for (const [driver, index] of data.externals.entries()) {
    // Each series starts one year before the game.
    newValues[index] = path.series[driver]![turn + data.turnsPerYear]!;
  }
  return newValues;
}

/** Returns a copy of `values` with the turn's five budget figures in their places. */
function setBudgetFigures(
  budget: BudgetSettings,
  values: number[],
  figures: BudgetFigures,
): number[] {
  const newValues = [...values];
  newValues[budget.revenue] = figures.revenue;
  newValues[budget.spending] = figures.spending;
  newValues[budget.interest] = figures.interest;
  newValues[budget.balance] = figures.balance;
  newValues[budget.debt] = figures.debt;
  return newValues;
}
