/** The voters: the crowd filled to the expected vote, and a card per group beneath it. */
import type { ReactElement } from 'react';
import type { GameData, TurnRecord, VoterGroup } from '../../../sim/model.ts';
import { ChangeMark } from '../../ChangeMark.tsx';
import { formatFigure } from '../../format.ts';
import { FigureChange } from '../../KeyFigures.tsx';
import type { Detail } from '../../session.ts';
import { Crowd } from './Crowd.tsx';
import { OpenName } from './OpenName.tsx';
import { Face } from './pictograms.tsx';
import styles from './VoterTable.module.css';

/** The expected vote, then the groups of each layer; a group's name opens its approval's panel. */
export function VoterTable(props: {
  data: GameData;
  history: TurnRecord[];
  onShow: (detail: Detail) => void;
}): ReactElement {
  const { data, history, onShow } = props;
  const { voteShare } = history.at(-1)!;
  const before = history.at(-2);
  const layers = data.voterLayers.map((layer) => ({
    ...layer,
    groups: data.voterGroups.filter((group) => group.layer === layer.id),
  }));
  return (
    <section className={styles.voters}>
      <div className={styles.vote}>
        <strong className={styles.share}>{formatFigure(voteShare, 'share')}</strong>
        <h2 className={styles.heading}>
          Expected vote
          {before !== undefined && (
            <span className={styles.change}>
              <ChangeMark change={voteShare - before.voteShare} unit="share" better="up" />
            </span>
          )}
        </h2>
        {/* The rule of `hasWon`: exactly half loses. */}
        <p className={styles.rule}>More than 50% wins the election.</p>
      </div>
      <Crowd voteShare={voteShare} />
      <div className={styles.layers}>
        {layers.map(({ id, name, groups }) => (
          <div key={id} className={styles.layer} style={{ flexGrow: groups.length }}>
            <h3 className={styles.title}>{name}</h3>
            <ul className={styles.groups}>
              {groups.map((group) => (
                <GroupCard
                  key={group.id}
                  data={data}
                  history={history}
                  group={group}
                  onShow={onShow}
                />
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

/** One group: its face, its approval with the last change, and a bar with a mark at 50. */
function GroupCard(props: {
  data: GameData;
  history: TurnRecord[];
  group: VoterGroup;
  onShow: (detail: Detail) => void;
}): ReactElement {
  const { data, history, group, onShow } = props;
  const { name, approval } = group;
  const value = history.at(-1)!.values[approval]!;
  return (
    <li className={styles.card} data-opens="card">
      <div className={styles.group}>
        <span className={styles.face}>
          <Face approval={value} />
        </span>
        <span className={styles.name}>
          <OpenName onClick={() => onShow({ kind: 'variable', index: approval })}>{name}</OpenName>
        </span>
      </div>
      <strong className={styles.approval}>
        {formatFigure(value, data.variables[approval]!.unit)}
      </strong>
      <small className={styles.moved}>
        <FigureChange data={data} history={history} index={approval} />
      </small>
      <span className={styles.bar} aria-hidden="true">
        <span className={styles.fill} style={{ width: `${value}%` }} />
      </span>
    </li>
  );
}
