/** The page before a game is open. */
import type { ReactElement } from 'react';
import styles from './StartPage.module.css';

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
      <h1>{name}</h1>
      <div className={styles.buttons}>
        {continueLabel !== null && (
          <button type="button" onClick={onContinue}>
            {continueLabel}
          </button>
        )}
        <button type="button" onClick={onNewGame}>
          New game
        </button>
      </div>
    </main>
  );
}
