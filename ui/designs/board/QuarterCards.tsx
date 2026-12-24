/**
 * The quarter's news as a short stack of cards: the situations first, then what moved most. The
 * sentences are those of the present screen's "This quarter" box (D-137).
 */
import type { ReactElement, ReactNode } from 'react';
import type { GameData, TurnRecord } from '../../../sim/model.ts';
import { ChangeMark } from '../../ChangeMark.tsx';
import { formatPeriod } from '../../format.ts';
import { findQuarterNews } from '../../quarterNews.ts';
import type { QuarterNews } from '../../quarterNews.ts';
import type { Detail } from '../../session.ts';
import { OpenName } from './OpenName.tsx';
import { Face, Pictogram, shapeOfVariable } from './pictograms.tsx';
import styles from './QuarterCards.module.css';

/** What the last turn did. Shows nothing before the first turn. */
export function QuarterCards(props: {
  data: GameData;
  history: TurnRecord[];
  /** Opens a figure's panel. */
  onShow: (detail: Detail) => void;
}): ReactElement | null {
  const { data, history, onShow } = props;
  const news = findQuarterNews(data, history);
  if (news === null) return null;
  const { turn, values } = history.at(-1)!;
  const quiet = Object.values(news).every((list) => list.length === 0);
  return (
    <section>
      <h2 className={styles.heading}>This quarter: {formatPeriod(data, turn)}</h2>
      {quiet && (
        <p className={styles.quiet}>
          Nothing to report: no situation is on, and the main figures did not move.
        </p>
      )}
      <SituationCards data={data} news={news} />
      <MoveCards title="Figures that moved most">
        {news.figures.map(({ variable, change }) => (
          <MoveCard
            key={variable}
            data={data}
            variable={variable}
            name={data.variables[variable]!.name}
            change={change}
            picture={<Pictogram shape={shapeOfVariable(data, variable)} />}
            onShow={onShow}
          />
        ))}
      </MoveCards>
      <MoveCards title="Voter groups that moved most">
        {news.groups.map(({ group, change }) => {
          const { name, approval } = data.voterGroups[group]!;
          return (
            <MoveCard
              key={approval}
              data={data}
              variable={approval}
              name={name}
              change={change}
              picture={<Face approval={values[approval]!} />}
              onShow={onShow}
            />
          );
        })}
      </MoveCards>
    </section>
  );
}

/** A card per situation that started or ended; the banners name those still on. */
function SituationCards(props: { data: GameData; news: QuarterNews }): ReactElement {
  const { data, news } = props;
  /** The situation's name. */
  const name = (index: number): string => data.situations[index]!.name;
  // Situations act one turn late, so neither a start nor an end has been felt yet.
  const lines = [
    ...news.started.map((i) => `${name(i)} has started. It acts from next quarter.`),
    ...news.ended.map((i) => `${name(i)} is over. Its effects start to fade next quarter.`),
  ];
  return (
    <>
      {lines.map((line) => (
        <p key={line} className={styles.situation}>
          <Pictogram shape="bell" />
          <span>{line}</span>
        </p>
      ))}
    </>
  );
}

/** A titled row of cards; nothing when nothing moved. */
function MoveCards(props: { title: string; children: ReactElement[] }): ReactElement | null {
  const { title, children } = props;
  if (children.length === 0) return null;
  return (
    <>
      <h3 className={styles.title}>{title}</h3>
      <ul className={styles.cards}>{children}</ul>
    </>
  );
}

/** One figure or group with its change. */
function MoveCard(props: {
  data: GameData;
  variable: number;
  name: string;
  change: number;
  picture: ReactNode;
  onShow: (detail: Detail) => void;
}): ReactElement {
  const { data, variable, name, change, picture, onShow } = props;
  const { unit, better } = data.variables[variable]!;
  return (
    <li className={styles.card} data-opens="card">
      <span className={styles.picture}>{picture}</span>
      <span className={styles.name}>
        <OpenName onClick={() => onShow({ kind: 'variable', index: variable })}>{name}</OpenName>
      </span>
      <strong className={styles.change}>
        <ChangeMark change={change} unit={unit} better={better} />
      </strong>
    </li>
  );
}
