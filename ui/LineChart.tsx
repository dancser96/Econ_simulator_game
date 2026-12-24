/**
 * A small line chart drawn by hand as SVG. The vertical axis does not start at zero, so the values
 * at its top and bottom are written beside it. A figure with a range is drawn on a window of at
 * least a fifth of that range, so that a small move looks small.
 */
import type { ReactElement } from 'react';
import type { Variable } from '../sim/model.ts';
import { formatFigure } from './format.ts';
import styles from './LineChart.module.css';

// The drawing's own units; the page stretches it to the panel's width.
const WIDTH = 340;
const HEIGHT = 170;
const LEFT = 6;
const RIGHT = WIDTH - 6;
/** The line runs between these two; the labels stand above and below it. */
const TOP = 26;
const BOTTOM = 122;
/** A display constant: the least share of a figure's range that the chart's height stands for. */
const WINDOW_SHARE = 0.2;

/** A figure's range; null for a budget figure and for a derived one without both ends. */
export function readRange(variable: Variable): { min: number; max: number } | null {
  if (variable.kind === 'accounting') return null;
  const { min, max } = variable;
  return min === null || max === null ? null : { min, max };
}

/** The values at the bottom and the top of the chart of a series that has at least one value. */
export function findChartWindow(
  values: number[],
  range: { min: number; max: number } | null,
): { low: number; high: number } {
  const lowest = Math.min(...values);
  const highest = Math.max(...values);
  if (range === null) return { low: lowest, high: highest };
  const height = Math.max(highest - lowest, WINDOW_SHARE * (range.max - range.min));
  const centred = (lowest + highest - height) / 2;
  // A derived figure is never cut off, so the series may leave its range; the window follows it.
  const floor = Math.min(range.min, lowest);
  const ceiling = Math.max(range.max, highest);
  const low = Math.min(Math.max(centred, floor), ceiling - height);
  return { low, high: low + height };
}

/**
 * The window of a series and how far down it each value stands, 0 at the top to 1 at the bottom. A
 * flat line sits in the middle.
 */
export function scaleToWindow(
  values: number[],
  unit: string,
  range: { min: number; max: number } | null,
): { low: number; high: number; flat: boolean; depths: number[] } {
  const { low, high } = findChartWindow(values, range);
  // Without a range, a movement too small to show in the figures is not drawn as one either.
  const flat = range === null && formatFigure(high, unit) === formatFigure(low, unit);
  const depths = values.map((value) => (flat ? 0.5 : (high - value) / (high - low)));
  return { low, high, flat, depths };
}

/** One line through a figure's values, from the start of the term to now, as SVG. */
export function LineChart(props: {
  values: number[];
  unit: string;
  title: string;
  /** The ends of the figure's range; null if it has none. */
  range: { min: number; max: number } | null;
  /** What the left and right ends of the line are; the right one shows once a turn is played. */
  startLabel: string;
  endLabel: string;
}): ReactElement {
  const { values, unit, title, range, startLabel, endLabel } = props;
  const latest = values.length - 1;
  const { low, high, flat, depths } = scaleToWindow(values, unit, range);
  const top = formatFigure(high, unit);
  const bottom = formatFigure(low, unit);
  const first = formatFigure(values[0]!, unit);
  const now = formatFigure(values[latest]!, unit);
  const points = placePoints(depths);
  const end = points[latest]!;
  return (
    <svg
      className={styles.chart}
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      role="img"
      aria-label={`${title}: ${first} at the start, ${now} now`}
    >
      <text x={LEFT} y={TOP - 11}>
        {top}
      </text>
      {!flat && (
        <text x={LEFT} y={BOTTOM + 19}>
          {bottom}
        </text>
      )}
      <line className={styles.axis} x1={LEFT} x2={RIGHT} y1={BOTTOM + 26} y2={BOTTOM + 26} />
      <text x={LEFT} y={HEIGHT - 6}>
        {startLabel}
      </text>
      {latest > 0 && (
        <text x={RIGHT} y={HEIGHT - 6} textAnchor="end">
          {endLabel}
        </text>
      )}
      <polyline className={styles.line} points={points.map(({ x, y }) => `${x},${y}`).join(' ')} />
      <circle className={styles.dot} cx={end.x} cy={end.y} r={4} />
    </svg>
  );
}

/** Spreads the values from left to right, each at its depth between the two ends of the line. */
function placePoints(depths: number[]): { x: number; y: number }[] {
  // One value alone stands at the start.
  const step = (RIGHT - LEFT) / Math.max(depths.length - 1, 1);
  return depths.map((depth, turn) => ({ x: LEFT + turn * step, y: TOP + depth * (BOTTOM - TOP) }));
}
