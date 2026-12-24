/**
 * A figure's history as a bare line. Its width is the whole term, so the empty part to the right is
 * the time left. It has the scale of the full chart in the figure's panel.
 */
import type { ReactElement } from 'react';
import { formatFigure } from '../../format.ts';
import { findChartWindow } from '../../LineChart.tsx';
import styles from './Sparkline.module.css';

const HEIGHT = 24;

/** Draws the values from turn 0 to now, on the chart's window. */
export function Sparkline(props: {
  values: number[];
  unit: string;
  /** The ends of the figure's range; null if it has none. */
  range: { min: number; max: number } | null;
  /** The number of turns in the term: the full width. */
  turns: number;
}): ReactElement {
  const { values, unit, range, turns } = props;
  const { low, high } = findChartWindow(values, range);
  // Without a range, a movement too small to show in the figures is not drawn as one either.
  const flat = range === null && formatFigure(high, unit) === formatFigure(low, unit);
  /** How far down the drawing a value stands, 0 to 1. */
  const depth = (value: number): number => (flat ? 0.5 : (high - value) / (high - low));
  const points = values.map((value, turn) => `${(turn / turns) * 100},${depth(value) * HEIGHT}`);
  return (
    <span className={styles.frame} aria-hidden="true">
      <svg viewBox={`0 0 100 ${HEIGHT}`} preserveAspectRatio="none" className={styles.drawing}>
        <polyline points={points.join(' ')} className={styles.line} />
      </svg>
      {/* Outside the drawing, whose stretching would turn a circle into an ellipse. */}
      <span
        className={styles.now}
        style={{
          left: `${((values.length - 1) / turns) * 100}%`,
          top: `${depth(values.at(-1)!) * 100}%`,
        }}
      />
    </span>
  );
}
