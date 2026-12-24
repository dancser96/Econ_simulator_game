/** A number set large with its unit small beside it. */
import type { ReactElement } from 'react';
import styles from './BigFigure.module.css';

/** Splits a text from `format.ts` after its number; a text without one, such as a choice, stays whole. */
export function BigFigure({ text }: { text: string }): ReactElement {
  const space = text.indexOf(' ');
  const startsWithNumber = /^[−\d]/.test(text);
  if (!startsWithNumber) return <span className={styles.words}>{text}</span>;
  if (space === -1) return <span className={styles.number}>{text}</span>;
  return (
    <span className={styles.figure}>
      <span className={styles.number}>{text.slice(0, space)}</span>{' '}
      <span className={styles.unit}>{text.slice(space + 1)}</span>
    </span>
  );
}
