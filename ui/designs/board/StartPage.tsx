/** The page before a game is open: a hand of cards, the country and the ways in. */
import type { CSSProperties, ReactElement } from 'react';
import { Pictogram } from './pictograms.tsx';
import type { Shape } from './pictograms.tsx';
import styles from './StartPage.module.css';

/** The cards of the picture, left to right, each in the colour of a kind of policy. */
const HAND: { shape: Shape; kind: string }[] = [
  { shape: 'coin', kind: 'tax' },
  { shape: 'cross', kind: 'spending' },
  { shape: 'book', kind: 'spending' },
  { shape: 'shield', kind: 'spending' },
  { shape: 'tools', kind: 'free' },
];

/** Shows the country, and offers to continue the saved game or to start a new one. */
export function StartPage(props: {
  /** The country's name. */
  name: string;
  /** What "Continue" says it opens; null when there is no save. */
  continueLabel: string | null;
  onNewGame: () => void;
  onContinue: () => void;
}): ReactElement {
  const { name, continueLabel, onNewGame, onContinue } = props;
  return (
    <main className={styles.page}>
      <div className={styles.hand} aria-hidden="true">
        {HAND.map(({ shape, kind }, i) => (
          <span
            key={shape}
            className={styles.card}
            data-kind={kind}
            // Counted from the middle card, which stands upright.
            style={{ '--turn': i - (HAND.length - 1) / 2 } as CSSProperties}
          >
            <Pictogram shape={shape} />
          </span>
        ))}
      </div>
      <h1 className={styles.name}>{name}</h1>
      <p className={styles.line}>You hold the budget. The voters hold the election.</p>
      <div className={styles.buttons}>
        {continueLabel !== null && (
          <button type="button" className={styles.first} onClick={onContinue}>
            {continueLabel}
          </button>
        )}
        <button
          type="button"
          className={continueLabel === null ? styles.first : styles.second}
          onClick={onNewGame}
        >
          New game
        </button>
      </div>
    </main>
  );
}
