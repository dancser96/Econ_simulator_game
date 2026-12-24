/**
 * The one control for every policy: a fader (the browser's range input) with a step button at each
 * end. A line marks the place in force, amber the planned move, and grey stripes what political
 * capital does not reach this turn.
 */
import type { CSSProperties, ReactElement, ReactNode } from 'react';
import type { Policy } from '../../../sim/model.ts';
import { formatPlace } from '../../format.ts';
import styles from './PolicyFader.module.css';

/** Up to this many places, every stop is labelled; above it, only the two ends. */
const MOST_LABELLED = 4;

/** Shows a policy's setting and plans a new one; the caller cuts a wanted place off at the reach. */
export function PolicyFader(props: {
  policy: Policy;
  /** The policy's name, as the row shows it. */
  title: ReactNode;
  /** The place in force now. */
  current: number;
  /** The planned place; equal to `current` when nothing is planned. */
  planned: number;
  /** The lowest and highest place political capital reaches this turn. */
  reach: { lowest: number; highest: number };
  onPlan: (place: number) => void;
}): ReactElement {
  const { policy, title, current, planned, reach, onPlan } = props;
  const top = policy.positions.length - 1;
  const places = [...policy.positions.keys()];
  const labelled = places.length <= MOST_LABELLED ? places : [0, top];
  return (
    <div className={styles.fader}>
      <div className={styles.head}>
        <h4 className={styles.title}>{title}</h4>
        <p className={planned === current ? styles.setting : `${styles.setting} ${styles.planned}`}>
          {planned !== current && `${nameStop(policy, current)} → `}
          {formatPlace(policy, planned)}
        </p>
      </div>
      <StepButton
        label={`Lower ${policy.name}`}
        disabled={planned - 1 < reach.lowest}
        onClick={() => onPlan(planned - 1)}
      >
        −
      </StepButton>
      <div className={styles.middle}>
        <span className={styles.track}>
          <Scale current={current} planned={planned} reach={reach} top={top} />
          <input
            type="range"
            className={planned === current ? styles.range : `${styles.range} ${styles.moved}`}
            min={0}
            max={top}
            step={1}
            value={planned}
            aria-label={policy.name}
            aria-valuetext={formatPlace(policy, planned)}
            onChange={(event) => onPlan(Number(event.target.value))}
          />
        </span>
        <span className={styles.stops}>
          {labelled.map((place) => (
            <span key={place}>{nameStop(policy, place)}</span>
          ))}
        </span>
      </div>
      <StepButton
        label={`Raise ${policy.name}`}
        disabled={planned + 1 > reach.highest}
        onClick={() => onPlan(planned + 1)}
      >
        +
      </StepButton>
    </div>
  );
}

/** One step down or up. */
function StepButton(props: {
  label: string;
  disabled: boolean;
  onClick: () => void;
  children: string;
}): ReactElement {
  const { label, disabled, onClick, children } = props;
  return (
    <button
      type="button"
      className={styles.step}
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

/** What lies behind the handle: the notches, the parts out of reach, the move and today's place. */
function Scale(props: {
  current: number;
  planned: number;
  reach: { lowest: number; highest: number };
  top: number;
}): ReactElement {
  const { current, planned, reach, top } = props;
  /** The stretch between two places. */
  const span = (from: number, to: number): CSSProperties => ({
    left: `${(from / top) * 100}%`,
    width: `${((to - from) / top) * 100}%`,
  });
  return (
    <span className={styles.scale} aria-hidden="true">
      <span className={styles.notches} style={{ backgroundSize: `${100 / top}% 100%` }} />
      <span className={styles.blocked} style={span(0, reach.lowest)} />
      <span className={styles.blocked} style={span(reach.highest, top)} />
      <span
        className={styles.move}
        style={span(Math.min(current, planned), Math.max(current, planned))}
      />
      <span className={styles.today} style={span(current, current)} />
    </span>
  );
}

/** A setting in few words: a named choice in full, a level without its unit. */
function nameStop(policy: Policy, place: number): string {
  const text = formatPlace(policy, place);
  return policy.positions[place]!.choiceName === null ? text.split(' ')[0]! : text;
}
