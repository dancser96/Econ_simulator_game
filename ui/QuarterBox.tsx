/**
 * The "This quarter" box: fixed sentences about the turn just played, with the figures filled in
 * (D-137). It needs no click and changes only with the next turn.
 */
import type { ReactElement } from 'react';
import type { GameData, TurnRecord } from '../sim/model.ts';
import { ChangeMark } from './ChangeMark.tsx';
import { LinkButton } from './FigureLink.tsx';
import { formatPeriod } from './format.ts';
import styles from './QuarterBox.module.css';
import { findQuarterNews } from './quarterNews.ts';
import type { QuarterNews } from './quarterNews.ts';
import type { Detail } from './session.ts';

/** The "This quarter" box: what the last turn did. Shows nothing before the first turn. */
export function QuarterBox(props: {
  data: GameData;
  history: TurnRecord[];
  /** Opens a figure's panel. */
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
  return (
    <section className={styles.box}>
      <h2 className={styles.heading}>This quarter: {formatPeriod(data, history.at(-1)!.turn)}</h2>
      {quiet && <p>Nothing to report: no situation is on, and the main figures did not move.</p>}
      <SituationLines data={data} news={news} />
      <div className={styles.lists}>
        <MoveList
          data={data}
          title="Figures that moved most"
          moves={news.figures}
          onShow={onShow}
        />
        <MoveList data={data} title="Voter groups that moved most" moves={groups} onShow={onShow} />
      </div>
    </section>
  );
}

/** A line per situation that started or ended, and one naming those still on. */
function SituationLines(props: { data: GameData; news: QuarterNews }): ReactElement {
  const { data, news } = props;
  /** The situation's name. */
  const name = (index: number): string => data.situations[index]!.name;
  // Situations act one turn late, so neither a start nor an end has been felt yet.
  return (
    <>
      {news.started.map((i) => (
        <p key={i}>{name(i)} has started. It acts from next quarter.</p>
      ))}
      {news.ended.map((i) => (
        <p key={i}>{name(i)} is over. Its effects start to fade next quarter.</p>
      ))}
      {news.stillOn.length > 0 && <p>Still on: {news.stillOn.map(name).join(', ')}</p>}
    </>
  );
}

/** A titled list of figures with their changes; nothing when none moved. */
function MoveList(props: {
  data: GameData;
  title: string;
  /** `name` replaces the variable's own, for a voter group. */
  moves: { variable: number; change: number; name?: string }[];
  onShow: (detail: Detail) => void;
}): ReactElement | null {
  const { data, title, moves, onShow } = props;
  if (moves.length === 0) return null;
  return (
    <div className={styles.list}>
      <h3 className={styles.title}>{title}</h3>
      <ul className={styles.moves}>
        {moves.map(({ variable, change, name }) => {
          const spec = data.variables[variable]!;
          return (
            <li key={variable} className={styles.move}>
              <span>
                <LinkButton onClick={() => onShow({ kind: 'variable', index: variable })}>
                  {name ?? spec.name}
                </LinkButton>
              </span>
              <ChangeMark change={change} unit={spec.unit} better={spec.better} />
            </li>
          );
        })}
      </ul>
    </div>
  );
}
