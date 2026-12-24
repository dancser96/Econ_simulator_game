/**
 * A list of amounts with small bars, so that the largest causes stand out before a number is read.
 * Every bar starts from one line in the middle: a push down goes left, a push up goes right.
 * Its colour says whether the push is good news.
 */
import type { CSSProperties, ReactElement } from 'react';
import styles from './CauseBars.module.css';
import { ChangeMark, findTone } from './ChangeMark.tsx';
import { LinkButton } from './FigureLink.tsx';
import { formatChange } from './format.ts';

/** One cause and how much it moved the figure. */
export interface CauseRow {
  label: string;
  amount: number;
  /** Opens the cause's own panel; null where it has none. */
  onOpen: (() => void) | null;
}

/** A list of amounts, each with a small bar scaled to the largest one. */
export function CauseBars(props: {
  rows: CauseRow[];
  unit: string;
  better: 'up' | 'down' | null;
}): ReactElement {
  const { rows, unit, better } = props;
  if (rows.length === 0) return <p>Nothing moved it.</p>;
  // Bars scale to the largest amount that is written as one.
  const shown = rows.filter(({ amount }) => formatChange(amount, unit) !== 'no change');
  const largest = Math.max(...shown.map(({ amount }) => Math.abs(amount)));
  return (
    <>
      <ul className={styles.list}>
        {rows.map(({ label, amount, onOpen }, index) => {
          // "No change" would be untrue beside a cause that did push a little.
          const negligible = formatChange(amount, unit) === 'no change';
          return (
            <li key={index} className={styles.row}>
              {onOpen === null ? (
                <span>{label}</span>
              ) : (
                <LinkButton onClick={onOpen}>{label}</LinkButton>
              )}
              <span className={styles.amount}>
                {negligible ? (
                  'almost nothing'
                ) : (
                  <ChangeMark change={amount} unit={unit} better={better} />
                )}
              </span>
              <span className={styles.track} aria-hidden="true">
                <span
                  className={styles.bar}
                  data-tone={findTone(amount, better)}
                  style={negligible ? { width: 0 } : placeBar(amount, largest)}
                />
                <span className={styles.zero} data-zero />
              </span>
            </li>
          );
        })}
      </ul>
      <p className={styles.legend} data-legend>
        Bars left of the line pushed it down, bars right of it pushed it up.
      </p>
    </>
  );
}

/** Where a bar sits: half the track is the largest amount, and the middle is zero. */
function placeBar(amount: number, largest: number): CSSProperties {
  const width = (Math.abs(amount) / largest) * 50;
  return { left: `${amount < 0 ? 50 - width : 50}%`, width: `${width}%` };
}
