/**
 * The two bars of the budget on one scale. Every piece is a button that names itself in the line
 * below: when pointed at, focused or tapped. A click, or a second tap, opens what it stands for.
 */
import { useRef, useState } from 'react';
import type { ReactElement, ReactNode } from 'react';
import { listBudgetLines } from '../../../sim/budget.ts';
import type { BudgetLine } from '../../../sim/budget.ts';
import type { GameData, TurnRecord } from '../../../sim/model.ts';
import { formatFigure, formatShareOf } from '../../format.ts';
import type { Detail } from '../../session.ts';
import styles from './BudgetBars.module.css';
import { OpenButton } from './OpenButton.tsx';

/** What a piece stands for; each has its look in the stylesheet. */
export type PieceLook = 'tax' | 'spending' | 'other' | 'interest' | 'deficit' | 'surplus';

/** One piece of a bar. */
interface Piece {
  id: string;
  name: string;
  /** Per year; a length, so never negative. */
  amount: number;
  look: PieceLook;
  /** The panel it opens; null for what no policy covers. */
  opens: Detail | null;
}

/** Draws the bars; `children` stands between them and the line that names a piece. */
export function BudgetBars(props: {
  data: GameData;
  /** The latest turn. */
  record: TurnRecord;
  onShow: (detail: Detail) => void;
  children: ReactNode;
}): ReactElement {
  const { data, record, onShow, children } = props;
  const { income, costs } = listPieces(data, record);
  const pieces = [...income, ...costs];
  const [shownId, setShownId] = useState<string | null>(null);
  const shown = pieces.findIndex(({ id }) => id === shownId);
  /** A piece's name, amount and share of GDP. */
  const describe = ({ name, amount }: Piece): string =>
    `${name}: ${formatFigure(amount, data.variables[data.budget.balance]!.unit)} a year, ` +
    formatShareOf(data, amount, record.values);
  /** One bar as a row of buttons. */
  const drawBar = (bar: Piece[]): ReactElement => (
    <div className={styles.bar}>
      {bar.map((piece) => (
        <PieceButton
          key={piece.id}
          piece={piece}
          label={describe(piece)}
          width={`${(piece.amount / sumAmounts(bar)) * 100}%`}
          isShown={piece.id === shownId}
          onName={() => setShownId(piece.id)}
          onShow={onShow}
        />
      ))}
    </div>
  );
  return (
    <>
      {drawBar(income)}
      {drawBar(costs)}
      {children}
      <div className={styles.line}>
        {shown === -1 ? (
          <p>Point at a piece of the bars, or tap it, to see what it is.</p>
        ) : (
          <PieceLine piece={pieces[shown]!} text={describe(pieces[shown]!)} onShow={onShow} />
        )}
        {/* Only on a phone, where the thinnest pieces are too small for a finger. */}
        <span className={styles.steps}>
          <button
            type="button"
            aria-label="Previous piece"
            onClick={() => setShownId(pieces.at(Math.max(shown, 0) - 1)!.id)}
          >
            ‹
          </button>
          <button
            type="button"
            aria-label="Next piece"
            onClick={() => setShownId(pieces[(shown + 1) % pieces.length]!.id)}
          >
            ›
          </button>
        </span>
      </div>
    </>
  );
}

/** One piece of a bar: a button that names the piece and opens its panel. */
function PieceButton(props: {
  piece: Piece;
  label: string;
  width: string;
  isShown: boolean;
  onName: () => void;
  onShow: (detail: Detail) => void;
}): ReactElement {
  const { piece, label, width, isShown, onName, onShow } = props;
  /** Whether the latest touch began on a piece that was not yet named. */
  const isFirstTap = useRef(false);
  return (
    <button
      type="button"
      className={`${styles.piece} ${styles[piece.look]}`}
      style={{ width }}
      aria-label={label}
      data-shown={isShown}
      onPointerEnter={({ pointerType }) => pointerType === 'mouse' && onName()}
      onFocus={onName}
      onPointerDown={({ pointerType }) => {
        isFirstTap.current = pointerType !== 'mouse' && !isShown;
      }}
      onClick={({ detail }) => {
        onName();
        // A key's click has no count. It opens at once, whatever a touch without a click left.
        const onlyNames = detail > 0 && isFirstTap.current;
        if (!onlyNames && piece.opens !== null) onShow(piece.opens);
      }}
    >
      <span className={styles.label}>{piece.name}</span>
    </button>
  );
}

/** What the picked piece is, with a way to its panel where it has one. */
function PieceLine(props: {
  piece: Piece;
  text: string;
  onShow: (detail: Detail) => void;
}): ReactElement {
  const { piece, text, onShow } = props;
  const { look, opens } = piece;
  return (
    <p>
      <PieceSwatch look={look} />
      <strong>{text}</strong>{' '}
      {opens !== null && (
        <span className={styles.open}>
          <OpenButton onClick={() => onShow(opens)}>Open</OpenButton>
        </span>
      )}
    </p>
  );
}

/** A small square in a piece's look. */
export function PieceSwatch({ look }: { look: PieceLook }): ReactElement {
  return <span className={`${styles.swatch} ${styles[look]}`} aria-hidden="true" />;
}

/** The length of a whole bar. */
function sumAmounts(pieces: Piece[]): number {
  return pieces.reduce((sum, { amount }) => sum + amount, 0);
}

/** The pieces of both bars; the balance fills the shorter one up, so both are equally long. */
function listPieces(data: GameData, record: TurnRecord): { income: Piece[]; costs: Piece[] } {
  const { budget, policies, variables } = data;
  const lines = listBudgetLines(data, record);
  /** Turns budget lines into pieces; `other` names what no policy covers. */
  const nameLines = (list: BudgetLine[], look: 'tax' | 'spending', other: string): Piece[] =>
    list.map(({ policy, amount }) =>
      policy === null
        ? { id: `other_${look}`, name: other, amount, look: 'other', opens: null }
        : {
            id: policies[policy]!.id,
            name: policies[policy]!.name,
            amount,
            look,
            opens: { kind: 'policy', index: policy },
          },
    );
  const income = nameLines(lines.revenue, 'tax', 'Other revenue');
  const costs = nameLines(lines.spending, 'spending', 'Other spending');
  costs.push({
    id: 'interest',
    name: variables[budget.interest]!.name,
    amount: record.values[budget.interest]!,
    look: 'interest',
    opens: { kind: 'variable', index: budget.interest },
  });
  const balance = record.values[budget.balance]!;
  const isDeficit = balance < 0;
  (isDeficit ? income : costs).push({
    id: 'balance',
    name: isDeficit ? 'Deficit' : 'Surplus',
    amount: Math.abs(balance),
    look: isDeficit ? 'deficit' : 'surplus',
    opens: { kind: 'variable', index: budget.balance },
  });
  return { income, costs };
}
