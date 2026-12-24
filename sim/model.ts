/**
 * The shapes of a loaded scenario (`GameData`) and of a game in progress (`GameState`).
 *
 * Every other module in `sim/` codes against these. Entities are kept in lists, in the order of
 * their data files, and refer to each other by position in those lists, not by ID: sums then run
 * in the same order on every machine. There are two exceptions: `PolicyChange.policy` is an ID,
 * because it is a player's action, written by people and saved in files, and `VoterGroup.layer` is
 * the ID of a voter layer, which only the screen looks up. Everything here is plain data that
 * survives `JSON.stringify` unchanged, which is what makes a game state saveable.
 */

/** The text of a scenario's data files, keyed by file name such as `effects.csv`. */
export type ScenarioFiles = Record<string, string>;

/** The shapes an effect row can take; the functions are in `curves.ts`. */
export type CurveName = 'linear' | 'diminishing' | 'accelerating' | 'threshold';

/** The formulas a derived figure can use; the functions are in `derived.ts`. */
export type FormulaName = 'share' | 'yearly_growth';

/** What every variable carries for display. */
interface VariableText {
  id: string;
  name: string;
  unit: string;
  /** What the figure means; null if the file does not say. */
  description: string | null;
  /** Where the starting figure comes from; null if the file does not say. */
  source: string | null;
  /** The heading it is listed under on screen; null keeps it out of the figure lists. */
  theme: string | null;
  /** True for the figures that are always in view. */
  key: boolean;
  /** Which direction is good news; null if neither is. */
  better: 'up' | 'down' | null;
}

/** Starting figure plus the sum of its incoming effect rows, cut off at `min` and `max`. */
export interface OrdinaryVariable extends VariableText {
  kind: 'ordinary';
  min: number;
  max: number;
}

/** An outside driver: an index whose values come from the drawn path, not from the network. */
export interface ExternalVariable extends VariableText {
  kind: 'external';
  min: number;
  max: number;
}

/** One of the five budget figures, computed as plain sums in `budget.ts` and never cut off. */
export interface AccountingVariable extends VariableText {
  kind: 'accounting';
}

/** A figure worked out from other variables at the end of a turn, such as debt as a share of GDP. */
export interface DerivedVariable extends VariableText {
  kind: 'derived';
  /** The low end of the scale effect rows and charts read it on; null if the file gives none. */
  min: number | null;
  /** The high end of that scale; null if the file gives none. The value is never cut off at it. */
  max: number | null;
  formula: FormulaName;
  /** Index of the variable the formula is about. */
  of: number;
  /** `share` only: index of the variable it is a share of. */
  over: number | null;
}

/** A simulated number. Its kind says where its value comes from each turn. */
export type Variable = OrdinaryVariable | ExternalVariable | AccountingVariable | DerivedVariable;

/** One place a policy can be set to. */
export interface PolicyPosition {
  /** The choice's ID for a policy with named choices, otherwise null. */
  choiceId: string | null;
  /** The choice's name for a policy with named choices, otherwise null. */
  choiceName: string | null;
  /** The level in the policy's unit; for a named choice, its place in the list (0, 1, 2…). */
  level: number;
  /** Yearly cost in base-year terms, before the spending trend. Zero unless the policy spends. */
  cost: number;
}

/** A lever the player sets. */
export interface Policy {
  id: string;
  name: string;
  unit: string;
  /** What the policy covers; null if the file does not say. */
  description: string | null;
  /** Where its figures come from; null if the file does not say. */
  source: string | null;
  kind: 'tax' | 'spending' | 'free';
  /** Every position the player can pick, lowest level first. */
  positions: PolicyPosition[];
  /** Index into `positions` at turn 0. */
  startPosition: number;
  /** The level at which a voter group counts the policy as neither high nor low (D-086). */
  neutralLevel: number;
  /** How much level counts as one unit when a change is priced: a tenth of the range, or 1 choice. */
  moveUnit: number;
  /** Political-capital price of one unit, by direction (D-082). */
  priceRaise: number;
  priceLower: number;
  /** Tax only: index of the variable the revenue scales with. */
  taxBase: number | null;
  /** Tax only: index of the variable holding the part of the rate that is collected. */
  collectedShare: number | null;
  /**
   * Set when the level changed shortly before the game (D-049): the level it had before, and how
   * many turns before turn 1 the change was made. The starting level held on those turns.
   */
  earlier: { level: number; turnsBeforeStart: number } | null;
}

/** A condition that is on or off; as an effect source it is 1 or 0. */
export interface Situation {
  id: string;
  name: string;
  /** What the condition means; null if the file does not say. */
  description: string | null;
  /** Index of the variable it watches. */
  reads: number;
  /** `above`: on when the value is above `on`, off again below `off`. `below`: the mirror image. */
  onWhen: 'above' | 'below';
  on: number;
  off: number;
}

/** One row of the effects file, with months turned into turns and IDs into positions. */
export interface Effect {
  source: { kind: 'policy' | 'variable' | 'situation'; index: number };
  /**
   * True when the source is known only at the end of a turn (an accounting or derived variable, or
   * a situation). The row then reads the source as it stood one turn earlier.
   */
  readsLate: boolean;
  /** The source is scaled to 0–1 between these before the curve sees it. */
  sourceMin: number;
  sourceMax: number;
  /** Index of the ordinary variable being pushed. */
  target: number;
  /** How far the target moves, in its own units, when the source crosses its whole range. */
  weight: number;
  curve: CurveName;
  /** `threshold` curve only: where it sits, already scaled to 0–1. Otherwise 0. */
  threshold: number;
  lagTurns: number;
  phaseInTurns: number;
  instantShare: number;
}

/** A voter group and the variable that holds its approval. */
export interface VoterGroup {
  id: string;
  name: string;
  /** ID of its layer in `GameData.voterLayers`, such as livelihood or income. */
  layer: string;
  /** Index of its approval variable. */
  approval: number;
}

/**
 * One voter group from each layer, with its share of adults, which is its weight in the vote. "Vote
 * share" means something else here: the player's result.
 */
export interface Combination {
  /** Indexes into `GameData.voterGroups`. */
  groups: number[];
  /** A weight; the vote count divides by the sum of all weights. */
  share: number;
}

/** One possible course of the outside drivers over the term. */
export interface Path {
  id: string;
  chance: number;
  /**
   * One list per outside driver, in the order of `GameData.externals`. Each list starts one year
   * before the game, so that a year-on-year rate exists from turn 0:
   * `series[driver][turn + turnsPerYear]` is the driver's index at `turn`.
   */
  series: number[][];
}

/** How the five budget figures are wired to the rest of the scenario. All amounts are per year. */
export interface BudgetSettings {
  /** Indexes of the five accounting variables. */
  revenue: number;
  spending: number;
  interest: number;
  balance: number;
  debt: number;
  /** Index of the variable holding the interest rate on the debt, in % a year. */
  interestRate: number;
  /** Index of the variable "other revenue" follows, one for one. */
  otherRevenueFollows: number;
  /**
   * Index of the variable, in % a year, whose rate wears the debt away, such as inflation; null if
   * nothing does.
   */
  debtErodedBy: number | null;
  /** Revenue at turn 0 that no tax policy covers. */
  otherRevenue: number;
  /** Spending at turn 0 that no spending policy covers, before the trend. */
  otherSpending: number;
}

/** One line of the credit, with the address the whole line links to; null for plain text. */
export interface CreditLine {
  text: string;
  url: string | null;
}

/** A scenario after loading and checking: everything the sim needs, and nothing it must look up. */
export interface GameData {
  name: string;
  /** Who the figures are owed to, as the page shows it; empty if the file does not say. */
  credit: CreditLine[];
  /** The month in which turn 1 begins, such as `2026-01`. */
  startMonth: string;
  turnsPerYear: number;
  /** Number of played turns before the election. */
  termTurns: number;
  capital: { start: number; perTurn: number; cap: number };
  /** How sharply support turns into votes; must be above 0 (the loader checks it). */
  voteSteepness: number;
  /** Index of the variable that the screen compares money with, such as GDP. */
  shareOf: number;
  variables: Variable[];
  /** Every variable's value at turn 0, in the order of `variables`. */
  startValues: number[];
  /** Indexes of the ordinary variables, in the order they are computed within a turn. */
  computeOrder: number[];
  /** Indexes of the external variables. */
  externals: number[];
  policies: Policy[];
  situations: Situation[];
  effects: Effect[];
  budget: BudgetSettings;
  /** What a spending line costs relative to base-year terms, for turn 0 up to `termTurns`. */
  trendIndex: number[];
  /** The ways of dividing the voters into groups, with their names for the screen. */
  voterLayers: { id: string; name: string }[];
  voterGroups: VoterGroup[];
  combinations: Combination[];
  paths: Path[];
}

/** The four integers of the seeded generator. */
export type RandomState = readonly [number, number, number, number];

/** One thing the player does in a turn: set a policy to a level, or to a named choice by its ID. */
export interface PolicyChange {
  policy: string;
  to: number | string;
}

/** The budget figures of one turn, as yearly amounts; `debt` is the debt at the end of the turn. */
export interface BudgetFigures {
  revenue: number;
  spending: number;
  interest: number;
  balance: number;
  debt: number;
}

/** Everything that is true at the end of one turn. Lists follow the order in `GameData`. */
export interface TurnRecord {
  turn: number;
  /** Per policy: index into that policy's `positions`. */
  places: number[];
  /** Per variable. */
  values: number[];
  /** Per situation. */
  situationsOn: boolean[];
  /** Per effect row: what it added to its target this turn, in the target's units. */
  contributions: number[];
  /** Political capital the player holds going into the next turn. */
  capital: number;
  /** The share of the vote, 0–1, the player would get in an election held now. */
  voteShare: number;
}

/** A game in progress. `history[t]` is turn t; turn 0 is the starting position. */
export interface GameState {
  seed: number;
  /**
   * The generator after the draws made so far. In phase 1 nothing reads it after the one draw at
   * the start (D-047); it is kept so that a later draw continues the same sequence.
   */
  random: RandomState;
  /** Index of the drawn path in `GameData.paths`. */
  path: number;
  history: TurnRecord[];
  /** `actions[t - 1]` is what the player did in turn t. */
  actions: PolicyChange[][];
}
