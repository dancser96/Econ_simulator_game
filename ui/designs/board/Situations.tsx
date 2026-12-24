/**
 * The situations of the scenario: one that is on is a banner near the top of the table, and those
 * that are off wait in a quiet row at its foot.
 */
import type { ReactElement } from 'react';
import type { GameData, TurnRecord } from '../../../sim/model.ts';
import { formatFigure } from '../../format.ts';
import type { Detail } from '../../session.ts';
import { OpenName } from './OpenName.tsx';
import { Pictogram } from './pictograms.tsx';
import styles from './Situations.module.css';

interface SituationProps {
  data: GameData;
  /** The latest turn. */
  record: TurnRecord;
  onShow: (detail: Detail) => void;
}

/** A banner per situation that is on; nothing while all is quiet. */
export function ActiveSituations({ data, record, onShow }: SituationProps): ReactElement[] {
  return listSituations(record, true).map((index) => {
    const { id, name, description } = data.situations[index]!;
    return (
      <section key={id} className={styles.banner} data-opens="card" aria-label={`${name} is on`}>
        <span className={styles.bell}>
          <Pictogram shape="bell" />
        </span>
        <div className={styles.about}>
          <h2 className={styles.name}>
            <OpenName onClick={() => onShow({ kind: 'situation', index })}>{name}</OpenName>
            <span className={styles.on}>On</span>
          </h2>
          {description !== null && <p>{description}</p>}
        </div>
        <Reading data={data} record={record} index={index} />
      </section>
    );
  });
}

/** One quiet card per situation that is off; nothing when none is. */
export function QuietSituations({ data, record, onShow }: SituationProps): ReactElement | null {
  const quiet = listSituations(record, false);
  if (quiet.length === 0) return null;
  return (
    <section>
      <h2 className={styles.heading}>Situations that are off</h2>
      <ul className={styles.row}>
        {quiet.map((index) => {
          const { id, name } = data.situations[index]!;
          return (
            <li key={id} className={styles.quiet} data-opens="card">
              <span className={styles.shape}>
                <Pictogram shape="bell" />
              </span>
              <h3 className={styles.name}>
                <OpenName onClick={() => onShow({ kind: 'situation', index })}>{name}</OpenName>
              </h3>
              <Reading data={data} record={record} index={index} />
            </li>
          );
        })}
      </ul>
    </section>
  );
}

/** The places of the situations that are on, or of those that are off. */
function listSituations(record: TurnRecord, on: boolean): number[] {
  return record.situationsOn.flatMap((isOn, index) => (isOn === on ? [index] : []));
}

/** The figure a situation watches, and the threshold that would switch it next. */
function Reading(props: { data: GameData; record: TurnRecord; index: number }): ReactElement {
  const { data, record, index } = props;
  const { reads, onWhen, on, off } = data.situations[index]!;
  const { name, unit } = data.variables[reads]!;
  const isOn = record.situationsOn[index]!;
  return (
    <p className={styles.reading}>
      {name}: <strong>{formatFigure(record.values[reads]!, unit)}</strong>
      <span className={styles.threshold}>
        {isOn
          ? `Ends ${onWhen === 'above' ? 'below' : 'above'} ${formatFigure(off, unit)}`
          : `Starts ${onWhen} ${formatFigure(on, unit)}`}
      </span>
    </p>
  );
}
