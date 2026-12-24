/**
 * A meter made of cells, the board's one shape for "how much of the whole": the term, political
 * capital, approval and the vote. The number always stands beside it, so readers skip the drawing.
 */
import type { ReactElement } from 'react';
import styles from './CellMeter.module.css';

/** What the lit cells say: state, or no judgement. */
export type Tone = 'good' | 'bad' | 'plain';

/** Lights the cells from 0 up to `value`; `planned` more of them, after those, light amber. */
export function CellMeter(props: {
  value: number;
  max: number;
  cells: number;
  tone: Tone;
  planned?: number;
  /** Values with a line across the meter, such as the 50 that wins. */
  marks?: number[];
  tall?: boolean;
}): ReactElement {
  const { value, max, cells, tone, planned = 0, marks = [], tall = false } = props;
  /** A value as a share of the meter's width. */
  const at = (amount: number): string => `${(amount / max) * 100}%`;
  return (
    <span className={tall ? `${styles.meter} ${styles.tall}` : styles.meter} aria-hidden="true">
      <span className={styles.cells} style={{ maskSize: `${100 / cells}% 100%` }}>
        <span className={`${styles.lit} ${styles[tone]}`} style={{ width: at(value) }} />
        <span className={`${styles.lit} ${styles.planned}`} style={{ width: at(planned) }} />
      </span>
      {marks.map((mark) => (
        <span key={mark} className={styles.mark} style={{ left: at(mark) }} />
      ))}
    </span>
  );
}
