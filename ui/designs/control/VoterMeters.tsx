/** How the voters see the government: the expected vote, then a meter per group. */
import type { ReactElement } from 'react';
import { hasWon } from '../../../sim/election.ts';
import type { GameData, TurnRecord } from '../../../sim/model.ts';
import type { Detail } from '../../session.ts';
import { CellMeter } from './CellMeter.tsx';
import { OpenButton } from './OpenButton.tsx';
import { Delta, LastChange, Readout } from './Readout.tsx';
import { Sparkline } from './Sparkline.tsx';
import styles from './VoterMeters.module.css';

/** Lists the groups under their layers' names; a group's name opens its approval's panel. */
export function VoterMeters(props: {
  data: GameData;
  history: TurnRecord[];
  onShow: (detail: Detail) => void;
}): ReactElement {
  const { data, history, onShow } = props;
  const { values } = history.at(-1)!;
  return (
    <>
      <ExpectedVote history={history} turns={data.termTurns} />
      {data.voterLayers.map((layer) => (
        <div key={layer.id}>
          <h3 className={styles.layer}>{layer.name}</h3>
          <ul className={styles.list}>
            {data.voterGroups
              .filter((group) => group.layer === layer.id)
              .map(({ id, name, approval }) => (
                <li key={id} className={styles.group}>
                  <OpenButton
                    wholeTile
                    onClick={() => onShow({ kind: 'variable', index: approval })}
                  >
                    {name}
                  </OpenButton>
                  <span className={styles.reading}>
                    <Readout value={values[approval]!} unit={data.variables[approval]!.unit} />
                    <small>
                      <LastChange data={data} history={history} index={approval} />
                    </small>
                  </span>
                  <ApprovalMeter approval={values[approval]!} />
                </li>
              ))}
          </ul>
        </div>
      ))}
    </>
  );
}

/** An approval on its scale from 0 to 100, with a line at 50. */
export function ApprovalMeter({ approval }: { approval: number }): ReactElement {
  return (
    <CellMeter
      value={approval}
      max={100}
      cells={40}
      tone={approval > 50 ? 'good' : 'bad'}
      marks={[50]}
    />
  );
}

/** The share of the vote an election today would bring, with its line since the start. */
function ExpectedVote({ history, turns }: { history: TurnRecord[]; turns: number }): ReactElement {
  const { voteShare } = history.at(-1)!;
  const before = history.at(-2);
  return (
    <div className={styles.vote}>
      <h3 className={styles.title}>Expected vote</h3>
      <p className={styles.result}>
        <strong className={hasWon(voteShare) ? styles.winning : styles.losing}>
          <Readout value={voteShare} unit="share" />
        </strong>
        {before !== undefined && (
          <Delta change={voteShare - before.voteShare} unit="share" better="up" />
        )}
      </p>
      <CellMeter
        value={voteShare}
        max={1}
        cells={40}
        tone={hasWon(voteShare) ? 'good' : 'bad'}
        marks={[0.5]}
        tall
      />
      {/* The rule of `hasWon`: exactly half loses. */}
      <p className={styles.rule}>More than 50% wins the election.</p>
      <Sparkline
        values={history.map((record) => record.voteShare)}
        unit="share"
        range={{ min: 0, max: 1 }}
        turns={turns}
      />
    </div>
  );
}
