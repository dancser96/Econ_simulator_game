/**
 * Shows how much a figure changed: sign, arrow and colour. The colour says whether the change is
 * good news; the sign and the arrow read without it.
 */
import type { ReactElement } from 'react';
import styles from './ChangeMark.module.css';
import { formatChange } from './format.ts';

/** Whether a change is good news, bad news or neither, with `better` saying which way is good. */
export function findTone(change: number, better: 'up' | 'down' | null): 'good' | 'bad' | 'plain' {
  if (better === null || change === 0) return 'plain';
  return better === (change > 0 ? 'up' : 'down') ? 'good' : 'bad';
}

/** One change of a figure, with `better` saying which way is good news. */
export function ChangeMark(props: {
  change: number;
  unit: string;
  better: 'up' | 'down' | null;
}): ReactElement {
  const { change, unit, better } = props;
  const text = formatChange(change, unit);
  if (text === 'no change') return <span className={styles.neutral}>{text}</span>;
  const tone = findTone(change, better);
  return (
    <span className={tone === 'plain' ? styles.neutral : styles[tone]}>
      <span aria-hidden="true">{change > 0 ? '▲' : '▼'}</span> {text}
    </span>
  );
}
