/**
 * The situations as warning lights, and a strip across the board for each one that is on. The
 * lights that are on stand at the top of the page, the others at its foot.
 *
 * A light is amber while the watched figure stands between the two thresholds of the data file:
 * past the value where the situation would end, but not yet at the value where it starts.
 */
import type { ReactElement } from 'react';
import type { GameData, Situation, TurnRecord } from '../../../sim/model.ts';
import { formatFigure } from '../../format.ts';
import type { Detail } from '../../session.ts';
import { OpenButton } from './OpenButton.tsx';
import styles from './Situations.module.css';

interface SituationProps {
  data: GameData;
  /** The latest turn. */
  record: TurnRecord;
  onShow: (detail: Detail) => void;
}

/** One line across the board per situation that is on; nothing while all is quiet. */
export function AlertStrips({ data, record, onShow }: SituationProps): ReactElement[] {
  return data.situations.flatMap(({ id, name, description }, index) =>
    record.situationsOn[index]
      ? [
          <section key={id} className={styles.alert} aria-label={`${name} is on`}>
            <WarningSign />
            <p>
              <strong className={styles.alertName}>
                <OpenButton onClick={() => onShow({ kind: 'situation', index })}>{name}</OpenButton>
              </strong>{' '}
              {description}
            </p>
          </section>,
        ]
      : [],
  );
}

/**
 * The lights of the situations that are on, or of those that are off, each with the figure it
 * watches and its next threshold; nothing when there is none.
 */
export function WarningLights(props: SituationProps & { on: boolean }): ReactElement | null {
  const { data, record, onShow, on } = props;
  if (!record.situationsOn.includes(on)) return null;
  return (
    <section className={on ? styles.active : styles.quiet}>
      <h2>{on ? 'Active situations' : 'Situations that are off'}</h2>
      <div className={styles.lights}>
        {data.situations.map((situation, index) => {
          if (record.situationsOn[index] !== on) return null;
          const { id, name, reads } = situation;
          const value = record.values[reads]!;
          const state = readLight(situation, value, on);
          const watched = data.variables[reads]!;
          return (
            <div
              key={id}
              className={state === 'off' ? styles.light : `${styles.light} ${styles[state]}`}
            >
              <h3 className={styles.name}>
                <OpenButton wholeTile onClick={() => onShow({ kind: 'situation', index })}>
                  {name}
                </OpenButton>
              </h3>
              <span className={styles.state}>{LIGHT_WORDS[state]}</span>
              <p className={styles.reading}>
                {watched.name}: {formatFigure(value, watched.unit)}
                <span className={styles.threshold}>
                  {describeThreshold(situation, watched.unit, on)}
                </span>
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

const LIGHT_WORDS = { on: '▲ On', near: '! Near', off: 'Off' };

/** What a situation's light shows. */
function readLight(
  { onWhen, off }: Situation,
  value: number,
  isOn: boolean,
): keyof typeof LIGHT_WORDS {
  if (isOn) return 'on';
  return (onWhen === 'above' ? value > off : value < off) ? 'near' : 'off';
}

/** The threshold that would switch the situation next. */
function describeThreshold({ onWhen, on, off }: Situation, unit: string, isOn: boolean): string {
  if (isOn) return `Ends ${onWhen === 'above' ? 'below' : 'above'} ${formatFigure(off, unit)}`;
  return `Starts ${onWhen} ${formatFigure(on, unit)}`;
}

/** A warning triangle. */
function WarningSign(): ReactElement {
  return (
    <svg viewBox="0 0 24 22" className={styles.sign} aria-hidden="true">
      <path d="M12 1 23 21H1Z" fill="currentColor" />
      <path d="M12 8v6M12 16v2.5" stroke="var(--color-alarm)" strokeWidth="2.5" />
    </svg>
  );
}
