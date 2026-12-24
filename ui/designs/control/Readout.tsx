/** The two ways this design writes a number: a value with its unit set small, and a change. */
import type { ReactElement } from 'react';
import type { GameData, TurnRecord } from '../../../sim/model.ts';
import { findTone } from '../../ChangeMark.tsx';
import { formatChange, formatFigure } from '../../format.ts';
import styles from './Readout.module.css';

/** A figure in the fixed-width face, its unit small behind it. */
export function Readout({ value, unit }: { value: number; unit: string }): ReactElement {
  const [number, ...rest] = formatFigure(value, unit).split(' ');
  return (
    <span className={styles.readout}>
      <span className={styles.number}>{number}</span>
      {rest.length > 0 && <span className={styles.unit}> {rest.join(' ')}</span>}
    </span>
  );
}

/**
 * A change with sign, arrow and colour. `short` leaves the unit out, for a place where the figure
 * itself stands right above with its unit.
 */
export function Delta(props: {
  change: number;
  unit: string;
  better: 'up' | 'down' | null;
  short?: boolean;
}): ReactElement {
  const { change, unit, better, short = false } = props;
  const text = formatChange(change, unit);
  if (text === 'no change') return <span className={styles.still}>{text}</span>;
  return (
    <span className={`${styles.delta} ${styles[findTone(change, better)]}`}>
      <span aria-hidden="true">{change > 0 ? '▲' : '▼'}</span>{' '}
      {short ? text.replace(` ${unit}`, '') : text}
    </span>
  );
}

/** How much a variable changed in the last turn; nothing before the first turn is played. */
export function LastChange(props: {
  data: GameData;
  history: TurnRecord[];
  /** The variable's place in `GameData.variables`. */
  index: number;
}): ReactElement | null {
  const { data, history, index } = props;
  if (history.length < 2) return null;
  const { unit, better } = data.variables[index]!;
  const change = history.at(-1)!.values[index]! - history.at(-2)!.values[index]!;
  return <Delta change={change} unit={unit} better={better} short />;
}
