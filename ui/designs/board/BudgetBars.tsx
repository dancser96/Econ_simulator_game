/**
 * The budget as two bars on one scale, revenue above spending. Every piece is a button: pointing at
 * it or reaching it with the keyboard writes what it is in the line below, and it opens its panel.
 */
import { useRef, useState } from 'react';
import type { CSSProperties, ReactElement, ReactNode } from 'react';
import type { GameData } from '../../../sim/model.ts';
import type { Detail, Game } from '../../session.ts';
import styles from './BudgetBars.module.css';
import { describePiece, listBudgetPieces } from './budgetPieces.ts';
import type { BudgetPiece } from './budgetPieces.ts';
import { Pictogram, shapeOfPolicy } from './pictograms.tsx';
import type { Shape } from './pictograms.tsx';

/** The two bars between the totals they belong to, and the line that names a piece. */
export function BudgetBars(props: {
  game: Game;
  /** The totals above the revenue bar and below the spending bar. */
  above: ReactNode;
  below: ReactNode;
  onShow: (detail: Detail) => void;
}): ReactElement {
  const { game, above, below, onShow } = props;
  const { data, state } = game;
  const record = state.history.at(-1)!;
  // The last piece named stays named, so that the line does not flicker between two pieces.
  const [named, setNamed] = useState<string | null>(null);
  const { incoming, outgoing } = listBudgetPieces(data, record);
  const full = incoming.reduce((sum, { amount }) => sum + Math.abs(amount), 0);
  const shown = [...incoming, ...outgoing].find(({ key }) => key === named);
  /** The pieces of one bar. */
  const listPieces = (pieces: BudgetPiece[]): ReactElement[] =>
    pieces.map((piece) => (
      <Piece
        key={piece.key}
        data={data}
        piece={piece}
        words={describePiece(data, record, piece)}
        width={Math.abs(piece.amount) / full}
        isNamed={piece.key === named}
        onName={() => setNamed(piece.key)}
        onShow={onShow}
      />
    ));
  return (
    <div>
      {above}
      <div className={styles.bar} data-kind="tax">
        {listPieces(incoming)}
      </div>
      <div className={styles.bar} data-kind="spending">
        {listPieces(outgoing)}
      </div>
      {below}
      <p className={styles.line}>
        {shown === undefined ? (
          'Choose a piece of a bar to see what it is.'
        ) : (
          <>
            <strong>{describePiece(data, record, shown)}</strong>
            {shown.opens !== null && <span className={styles.again}> Tap again to open.</span>}
          </>
        )}
      </p>
    </div>
  );
}

/** One piece of a bar. The first tap of a finger only names it, because a finger cannot hover. */
function Piece(props: {
  data: GameData;
  piece: BudgetPiece;
  /** What it is, in one line. */
  words: string;
  /** Its part of the bar's length, 0 to 1. */
  width: number;
  isNamed: boolean;
  onName: () => void;
  onShow: (detail: Detail) => void;
}): ReactElement {
  const { data, piece, words, width, isNamed, onName, onShow } = props;
  const { name, look, opens } = piece;
  const shape = findShape(data, piece);
  // Focus names the piece before the click arrives, so the press has to remember how it was.
  const onlyNames = useRef(false);
  return (
    <button
      type="button"
      className={styles[look]}
      style={{ width: `${width * 100}%` }}
      aria-label={words}
      data-named={isNamed || undefined}
      onPointerEnter={onName}
      onFocus={onName}
      onPointerDownCapture={({ pointerType }) => {
        onlyNames.current = pointerType === 'touch' && !isNamed;
      }}
      // A touch that turns into a scroll sends no click, and must not silence a later Enter key.
      onPointerCancel={() => {
        onlyNames.current = false;
      }}
      onClick={() => {
        if (opens !== null && !onlyNames.current) onShow(opens);
        onlyNames.current = false;
      }}
    >
      <span className={styles.label}>
        {shape !== null && (
          <span className={styles.shape}>
            <Pictogram shape={shape} />
          </span>
        )}
        <span className={styles.name} style={{ '--letters': name.length } as CSSProperties}>
          {name}
        </span>
      </span>
    </button>
  );
}

/** The shape on a piece: the policy's own, or the stack of coins on the interest bill. */
function findShape(data: GameData, { look, opens }: BudgetPiece): Shape | null {
  if (look === 'interest') return 'stack';
  return opens?.kind === 'policy' ? shapeOfPolicy(data, opens.index) : null;
}
