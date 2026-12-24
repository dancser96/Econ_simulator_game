/**
 * The one control for every policy: the browser's range input with a step button at each end. The
 * part of the range that political capital does not reach this turn is shaded.
 */
import type { ReactElement } from 'react';
import type { Policy } from '../sim/model.ts';
import { formatPlace } from './format.ts';
import styles from './PolicySlider.module.css';

/** Up to this many places, every stop is labelled; above it, only the two ends. */
const MOST_LABELLED = 4;

/** Shows a policy's setting and plans a new one; the caller cuts a wanted place off at the reach. */
export function PolicySlider(props: {
  policy: Policy;
  /** The place in force now. */
  current: number;
  /** The planned place; equal to `current` when nothing is planned. */
  planned: number;
  /** The lowest and highest place political capital reaches this turn. */
  reach: { lowest: number; highest: number };
  onPlan: (place: number) => void;
}): ReactElement {
  const { policy, current, planned, reach, onPlan } = props;
  const top = policy.positions.length - 1;
  const places = [...policy.positions.keys()];
  const labelled = places.length <= MOST_LABELLED ? places : [0, top];
  return (
    <div className={styles.slider}>
      <p className={styles.setting}>
        {formatPlace(policy, current)}
        {planned !== current && ` → ${formatPlace(policy, planned)}`}
      </p>
      <button
        type="button"
        className={styles.step}
        aria-label={`Lower ${policy.name}`}
        disabled={planned - 1 < reach.lowest}
        onClick={() => onPlan(planned - 1)}
      >
        −
      </button>
      {/* The shade sits on a wrapper: Chrome paints no background on a range input itself. */}
      <span className={styles.track} style={{ background: shadeOutside(reach, top) }}>
        <input
          type="range"
          className={styles.range}
          min={0}
          max={top}
          step={1}
          value={planned}
          aria-label={policy.name}
          aria-valuetext={formatPlace(policy, planned)}
          onChange={(event) => onPlan(Number(event.target.value))}
        />
      </span>
      <button
        type="button"
        className={styles.step}
        aria-label={`Raise ${policy.name}`}
        disabled={planned + 1 > reach.highest}
        onClick={() => onPlan(planned + 1)}
      >
        +
      </button>
      <div className={styles.stops}>
        {labelled.map((place) => (
          <span key={place}>{formatPlace(policy, place)}</span>
        ))}
      </div>
    </div>
  );
}

/** A background that shades the track below the lowest and above the highest place in reach. */
function shadeOutside(reach: { lowest: number; highest: number }, top: number): string {
  /** Where the handle's middle stands at a place: Chrome's handle is 1rem wide. */
  const at = (place: number): string => `calc(0.5rem + (100% - 1rem) * ${place / top})`;
  // At an end of the range the shade stops at the edge, so that half a handle is not shaded.
  const from = reach.lowest === 0 ? '0%' : at(reach.lowest);
  const to = reach.highest === top ? '100%' : at(reach.highest);
  const shade = 'var(--color-border)';
  return `linear-gradient(to right, ${shade} ${from}, transparent ${from} ${to}, ${shade} ${to})`;
}
