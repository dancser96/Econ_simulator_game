/**
 * The money of one turn, as plain sums that are never cut off.
 *
 * All amounts are per year, so a turn moves the debt by the balance and the erosion, each divided by
 * turns per year. The `!` after a list lookup tells the type checker that the entry exists; the load
 * step has checked every index, and that every tax names its base and its collected share.
 */
import type { BudgetFigures, GameData, Policy, TurnRecord } from './model.ts';

/** One line of the budget; `policy` is null for "other revenue" and "other spending". */
export interface BudgetLine {
  /** Index into `GameData.policies`. */
  policy: number | null;
  /** Per year. */
  amount: number;
}

/** What one tax brings in: headline rate times collected share times tax base. */
export function taxRevenue(policy: Policy, place: number, values: number[]): number {
  const rate = policy.positions[place]!.level / 100;
  return rate * values[policy.collectedShare!]! * values[policy.taxBase!]!;
}

/** What one spending lever costs in a turn, with the spending trend. */
export function leverCost(data: GameData, policy: Policy, place: number, turn: number): number {
  return policy.positions[place]!.cost * data.trendIndex[turn]!;
}

/** Sums what the taxes bring in. */
function sumTaxes(policies: Policy[], places: number[], values: number[]): number {
  let sum = 0;
  for (const [index, policy] of policies.entries()) {
    if (policy.kind === 'tax') {
      sum += taxRevenue(policy, places[index]!, values);
    }
  }
  return sum;
}

/** Sums the cost of the spending policies in base-year terms, before the trend. */
function sumPolicyCosts(policies: Policy[], places: number[]): number {
  let sum = 0;
  for (const [index, policy] of policies.entries()) {
    if (policy.kind === 'spending') {
      sum += policy.positions[places[index]!]!.cost;
    }
  }
  return sum;
}

/** The revenue that no tax policy covers, which moves one for one with the variable it follows. */
function findOtherRevenue(data: GameData, values: number[]): number {
  const { otherRevenue, otherRevenueFollows } = data.budget;
  // Dividing first gives exactly 1 while the followed variable stands at its starting figure.
  const followed = values[otherRevenueFollows]! / data.startValues[otherRevenueFollows]!;
  return otherRevenue * followed;
}

/**
 * How much of the debt rising prices wear away, per year. Money is in constant prices but the debt
 * is owed in the money of the day, so its real size shrinks; a negative rate makes it grow.
 */
export function findErosion(data: GameData, values: number[], openingDebt: number): number {
  const { debtErodedBy } = data.budget;
  return debtErodedBy === null ? 0 : (values[debtErodedBy]! / 100) * openingDebt;
}

/** Works out revenue, spending, interest, the balance and the closing debt of one turn. */
export function computeBudget(
  data: GameData,
  values: number[],
  places: number[],
  turn: number,
  openingDebt: number,
): BudgetFigures {
  const { otherSpending, interestRate } = data.budget;
  const revenue = sumTaxes(data.policies, places, values) + findOtherRevenue(data, values);
  const baseSpending = sumPolicyCosts(data.policies, places) + otherSpending;
  const spending = baseSpending * data.trendIndex[turn]!;
  const interest = (values[interestRate]! / 100) * openingDebt;
  const balance = revenue - spending - interest;
  const erosion = findErosion(data, values, openingDebt);
  const debt = openingDebt - balance / data.turnsPerYear - erosion / data.turnsPerYear;
  return { revenue, spending, interest, balance, debt };
}

/**
 * The lines that add up to a turn's revenue and spending: the policies in the order of
 * `GameData.policies`, then what no policy covers. The interest bill is not among them.
 */
export function listBudgetLines(
  data: GameData,
  record: TurnRecord,
): { revenue: BudgetLine[]; spending: BudgetLine[] } {
  const { turn, places, values } = record;
  const revenue: BudgetLine[] = [];
  const spending: BudgetLine[] = [];
  for (const [index, policy] of data.policies.entries()) {
    const place = places[index]!;
    if (policy.kind === 'tax') {
      revenue.push({ policy: index, amount: taxRevenue(policy, place, values) });
    } else if (policy.kind === 'spending') {
      spending.push({ policy: index, amount: leverCost(data, policy, place, turn) });
    }
  }
  revenue.push({ policy: null, amount: findOtherRevenue(data, values) });
  spending.push({ policy: null, amount: data.budget.otherSpending * data.trendIndex[turn]! });
  return { revenue, spending };
}

/** What the policies at their starting positions leave uncovered of the published totals. */
export function findOtherLines(
  policies: Policy[],
  startValues: number[],
  publishedRevenue: number,
  publishedSpending: number,
): { otherRevenue: number; otherSpending: number } {
  const places = policies.map((policy): number => policy.startPosition);
  return {
    otherRevenue: publishedRevenue - sumTaxes(policies, places, startValues),
    otherSpending: publishedSpending - sumPolicyCosts(policies, places),
  };
}
