/**
 * The report on the turn just played, as a band of readings across the board: the same sentences
 * and picks as the classic "This quarter" box.
 */
import type { ReactElement } from 'react';
import type { GameData, TurnRecord } from '../../../sim/model.ts';
import { formatPeriod } from '../../format.ts';
import { findQuarterNews } from '../../quarterNews.ts';
import type { Detail } from '../../session.ts';
import { OpenButton } from './OpenButton.tsx';
import styles from './QuarterReport.module.css';
import { Delta } from './Readout.tsx';

/** What the last turn did. Shows nothing before the first turn. */
export function QuarterReport(props: {
  data: GameData;
  history: TurnRecord[];
  onShow: (detail: Detail) => void;
}): ReactElement | null {
  const { data, history, onShow } = props;
  const news = findQuarterNews(data, history);
  if (news === null) return null;
  const quiet = Object.values(news).every((list) => list.length === 0);
  const groups = news.groups.map(({ group, change }) => ({
    variable: data.voterGroups[group]!.approval,
    name: data.voterGroups[group]!.name,
    change,
  }));
  /** The situation's name. */
  const name = (index: number): string => data.situations[index]!.name;
  // Situations act one turn late, so neither a start nor an end has been felt yet.
  return (
    <section className={styles.report}>
      <div className={styles.head}>
        <h2>This quarter: {formatPeriod(data, history.at(-1)!.turn)}</h2>
        {quiet && <p>Nothing to report: no situation is on, and the main figures did not move.</p>}
        {news.started.map((i) => (
          <p key={i}>{name(i)} has started. It acts from next quarter.</p>
        ))}
        {news.ended.map((i) => (
          <p key={i}>{name(i)} is over. Its effects start to fade next quarter.</p>
        ))}
        {news.stillOn.length > 0 && <p>Still on: {news.stillOn.map(name).join(', ')}</p>}
      </div>
      <Moves data={data} title="Figures that moved most" moves={news.figures} onShow={onShow} />
      <Moves data={data} title="Voter groups that moved most" moves={groups} onShow={onShow} />
    </section>
  );
}

/** A titled row of figures with their changes; nothing when none moved. */
function Moves(props: {
  data: GameData;
  title: string;
  /** `name` replaces the variable's own, for a voter group. */
  moves: { variable: number; change: number; name?: string }[];
  onShow: (detail: Detail) => void;
}): ReactElement | null {
  const { data, title, moves, onShow } = props;
  if (moves.length === 0) return null;
  return (
    <div className={styles.moves} style={{ flexGrow: moves.length }}>
      <h3>{title}</h3>
      <ul>
        {moves.map(({ variable, change, name }) => {
          const spec = data.variables[variable]!;
          return (
            <li key={variable}>
              <Delta change={change} unit={spec.unit} better={spec.better} />
              <OpenButton wholeTile onClick={() => onShow({ kind: 'variable', index: variable })}>
                {name ?? spec.name}
              </OpenButton>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
