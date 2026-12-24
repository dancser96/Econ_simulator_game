/** How the voters see the government: the expected vote, then each group's approval. */
import type { ReactElement } from 'react';
import type { GameData, TurnRecord } from '../sim/model.ts';
import { ChangeMark } from './ChangeMark.tsx';
import { formatFigure } from './format.ts';
import { FigureRow } from './KeyFigures.tsx';
import type { Detail } from './session.ts';
import styles from './VoterGroups.module.css';

/** Lists the groups under their layers' names; a group's name opens its approval's panel. */
export function VoterGroups(props: {
  data: GameData;
  history: TurnRecord[];
  onShow: (detail: Detail) => void;
}): ReactElement {
  const { data, history, onShow } = props;
  const { voteShare } = history.at(-1)!;
  const before = history.at(-2);
  return (
    <>
      <p className={styles.vote}>
        Expected vote{' '}
        <span className={styles.result}>
          <strong>{formatFigure(voteShare, 'share')}</strong>
          {before !== undefined && (
            <span className={styles.change}>
              <ChangeMark change={voteShare - before.voteShare} unit="share" better="up" />
            </span>
          )}
        </span>
      </p>
      {/* The rule of `hasWon`: exactly half loses. */}
      <p className={styles.rule}>More than 50% wins the election.</p>
      {data.voterLayers.map((layer) => (
        <div key={layer.id}>
          <h3 className={styles.layer}>{layer.name}</h3>
          <dl className={styles.list}>
            {data.voterGroups
              .filter((group) => group.layer === layer.id)
              .map(({ id, name, approval }) => (
                <FigureRow
                  key={id}
                  data={data}
                  history={history}
                  index={approval}
                  name={name}
                  onShow={onShow}
                />
              ))}
          </dl>
        </div>
      ))}
    </>
  );
}
