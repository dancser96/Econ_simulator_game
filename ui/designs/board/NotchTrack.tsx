/**
 * A policy's levels as a row of notches between a large minus and plus. The notches political
 * capital does not reach this turn are small and grey. The browser's own range input lies over
 * them, unseen, so that dragging and the arrow keys work.
 */
import type { CSSProperties, ReactElement } from 'react';
import type { Policy } from '../../../sim/model.ts';
import { formatPlace } from '../../format.ts';
import styles from './NotchTrack.module.css';

/** Up to this many places, every stop is labelled; above it, only the two ends. */
const MOST_LABELLED = 4;

/** Shows a policy's setting and plans a new one; the caller cuts a wanted place off at the reach. */
export function NotchTrack(props: {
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
  const places = [...policy.positions.keys()];
  const top = places.length - 1;
  const labelled = places.length <= MOST_LABELLED ? places : [0, top];
  /** The look of one notch. */
  const lookOf = (place: number): string | undefined => {
    if (place === current) return styles.current;
    return place < reach.lowest || place > reach.highest ? styles.beyond : styles.within;
  };
  return (
    <div className={styles.control}>
      <button
        type="button"
        className={styles.step}
        aria-label={`Lower ${policy.name}`}
        disabled={planned - 1 < reach.lowest}
        onClick={() => onPlan(planned - 1)}
      >
        −
      </button>
      <div className={styles.track} style={{ '--count': places.length } as CSSProperties}>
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
        {places.map((place) => (
          <span key={place} className={lookOf(place)} />
        ))}
        <span
          className={styles.knob}
          style={{ left: `${((planned + 0.5) / places.length) * 100}%` }}
        />
      </div>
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
