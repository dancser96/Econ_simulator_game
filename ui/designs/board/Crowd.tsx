/** One hundred small figures, as many of them filled as percent of the vote, in two halves. */
import type { CSSProperties, ReactElement } from 'react';
import { hasWon } from '../../../sim/election.ts';
import styles from './Crowd.module.css';

const HALF = 50;

/** The crowd for a vote share of 0–1; `reveal` fills it one by one. The text beside it says the share. */
export function Crowd(props: { voteShare: number; reveal?: boolean }): ReactElement {
  const { voteShare, reveal = false } = props;
  // Rounding alone would show a win of 50.3% as 50 figures, which do not pass the line.
  const rounded = Math.round(voteShare * 100);
  const votes = hasWon(voteShare) ? Math.max(rounded, HALF + 1) : Math.min(rounded, HALF);
  return (
    <div className={reveal ? styles.reveal : styles.crowd} aria-hidden="true">
      <Half first={0} votes={votes} />
      <span className={styles.line}>50%</span>
      <Half first={HALF} votes={votes} />
    </div>
  );
}

/** Fifty figures, counted from `first`. */
function Half({ first, votes }: { first: number; votes: number }): ReactElement {
  return (
    <div className={styles.half}>
      {Array.from({ length: HALF }, (_, i) => first + i).map((place) => (
        <svg
          key={place}
          viewBox="0 0 16 24"
          className={place < votes ? styles.with : styles.without}
          style={{ '--place': place } as CSSProperties}
        >
          <circle cx="8" cy="6" r="4.4" />
          <path d="M1.5 22.5v-4a6.5 6.5 0 0 1 13 0v4z" />
        </svg>
      ))}
    </div>
  );
}
