/**
 * Where a budget figure comes from: the lines of a sum, or a sentence for the interest bill and
 * the debt.
 *
 * The `!` after a list lookup tells the type checker that the entry exists: the indexes come
 * from the loaded data, and turn 0 is always there.
 */
import type { ReactElement } from 'react';
import { findErosion, listBudgetLines } from '../sim/budget.ts';
import type { BudgetLine } from '../sim/budget.ts';
import type { GameData, TurnRecord } from '../sim/model.ts';
import { ChangeMark } from './ChangeMark.tsx';
import styles from './DetailPanel.module.css';
import { FigureLink, LinkButton } from './FigureLink.tsx';
import type { FigureProps } from './FigureLink.tsx';
import { formatFigure } from './format.ts';
import type { Detail, Game } from './session.ts';

/** The sums show their budget lines; the interest bill and the debt say where they come from. */
export function BudgetFigure({ game, index, onShow }: FigureProps): ReactElement {
  const { budget } = game.data;
  /** A figure of the budget as a button. */
  const link = (variable: number): ReactElement => (
    <FigureLink game={game} index={variable} onShow={onShow} />
  );
  if (index === budget.debt) {
    return (
      <>
        <p>
          Worked out from the debt a quarter earlier and the {link(budget.balance)}: each quarter,
          that quarter’s part of a yearly deficit is added to the debt, and a surplus is taken off.
          {budget.debtErodedBy !== null && (
            <> {link(budget.debtErodedBy)} moves it too: rising prices wear the debt away.</>
          )}
        </p>
        <DebtMoves game={game} />
      </>
    );
  }
  if (index === budget.interest) {
    return (
      <p>
        Worked out from this quarter’s {link(budget.interestRate)} and the {link(budget.debt)} at
        the end of the quarter before.
      </p>
    );
  }
  return <BudgetLines game={game} index={index} onShow={onShow} />;
}

/** What moved the debt in the latest turn; the amounts are that turn's part of the yearly ones. */
function DebtMoves({ game }: { game: Game }): ReactElement | null {
  const { data, state } = game;
  const { budget, turnsPerYear } = data;
  const { values } = state.history.at(-1)!;
  const previous = state.history.at(-2);
  if (previous === undefined) return null;
  const balance = values[budget.balance]! / turnsPerYear;
  const erosion = findErosion(data, values, previous.values[budget.debt]!) / turnsPerYear;
  /** An amount without its sign, which the words around it carry. */
  const write = (amount: number): string =>
    formatFigure(Math.abs(amount), data.variables[budget.debt]!.unit);
  return (
    <>
      <h3>What moved it since last quarter</h3>
      <ul className={styles.lines}>
        <li>
          {balance > 0
            ? `The surplus took ${write(balance)} off`
            : `The deficit added ${write(balance)}`}
        </li>
        {budget.debtErodedBy !== null && (
          <li>
            {erosion < 0
              ? `Falling prices added ${write(erosion)}`
              : `Rising prices took ${write(erosion)} off`}
          </li>
        )}
      </ul>
    </>
  );
}

/** The lines that add up to revenue, spending or the balance, each with its latest change. */
function BudgetLines({ game, index, onShow }: FigureProps): ReactElement {
  const { data, state } = game;
  const { unit, better } = data.variables[index]!;
  const lines = listLines(data, state.history.at(-1)!, index);
  const previous = state.history.at(-2);
  const earlier = previous === undefined ? null : listLines(data, previous, index);
  return (
    <>
      <h3>The lines that add up to it</h3>
      <p className={styles.small}>
        Amounts are per year{earlier !== null && ', with the change since last quarter below'}.
      </p>
      <ul className={styles.lines}>
        {lines.map(({ label, amount, opens }, row) => (
          <li key={label}>
            {opens === null ? (
              <span>{label}</span>
            ) : (
              <LinkButton onClick={() => onShow(opens)}>{label}</LinkButton>
            )}
            <span className={styles.amount}>
              {formatFigure(amount, unit)}
              {earlier !== null && (
                <small>
                  <ChangeMark change={amount - earlier[row]!.amount} unit={unit} better={better} />
                </small>
              )}
            </span>
          </li>
        ))}
      </ul>
    </>
  );
}

/** One budget line as the panel lists it. */
interface NamedLine {
  label: string;
  /** Negative where it lowers the balance. */
  amount: number;
  /** The panel its name opens; null for what no policy covers. */
  opens: Detail | null;
}

/** The named lines of revenue, spending or the balance in one turn, in a fixed order. */
function listLines(data: GameData, record: TurnRecord, index: number): NamedLine[] {
  const { budget } = data;
  const { revenue, spending } = listBudgetLines(data, record);
  /** Names the lines of one side of the budget; `sign` is -1 for costs within the balance. */
  const nameLines = (lines: BudgetLine[], otherLabel: string, sign: 1 | -1): NamedLine[] =>
    lines.map(({ policy, amount }) => ({
      label: policy === null ? otherLabel : data.policies[policy]!.name,
      amount: sign * amount,
      opens: policy === null ? null : { kind: 'policy', index: policy },
    }));
  if (index === budget.revenue) return nameLines(revenue, 'Other revenue', 1);
  if (index === budget.spending) return nameLines(spending, 'Other spending', 1);
  return [
    ...nameLines(revenue, 'Other revenue', 1),
    ...nameLines(spending, 'Other spending', -1),
    {
      label: data.variables[budget.interest]!.name,
      amount: -record.values[budget.interest]!,
      opens: { kind: 'variable', index: budget.interest },
    },
  ];
}
