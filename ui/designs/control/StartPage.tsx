/** The page before a game is open: the board with its lights still off. */
import type { ReactElement } from 'react';
import { CellMeter } from './CellMeter.tsx';
import styles from './StartPage.module.css';

/** How far each meter of the resting board reaches, 0 to 100. A picture, not figures. */
const RESTING_METERS = [22.5, 30, 45, 57.5, 65, 52.5, 40, 47.5, 60, 72.5, 65, 50, 35, 27.5];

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
      <div className={styles.meters} aria-hidden="true">
        {RESTING_METERS.map((value, index) => (
          <CellMeter key={index} value={value} max={100} cells={40} tone="plain" tall />
        ))}
      </div>
      <div className={styles.desk}>
        <h1>{name}</h1>
        <p>Set the taxes and the spending, keep the debt in hand, and face the voters.</p>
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
      </div>
    </main>
  );
}
