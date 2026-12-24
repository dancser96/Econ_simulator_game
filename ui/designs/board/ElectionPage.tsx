/** The result at the end of the term, counted out in the crowd, and what the term changed. */
import type { ReactElement } from 'react';
import { hasWon } from '../../../sim/election.ts';
import type { GameData, TurnRecord } from '../../../sim/model.ts';
import { ChangeMark } from '../../ChangeMark.tsx';
import { formatFigure, formatShareOf } from '../../format.ts';
import type { Game } from '../../session.ts';
import { BigFigure } from './BigFigure.tsx';
import { Crowd } from './Crowd.tsx';
import styles from './ElectionPage.module.css';

/** Says in words whether the government stays, because a rounded share can mislead. */
export function ElectionPage(props: { game: Game; onNewGame: () => void }): ReactElement {
  const { game, onNewGame } = props;
  const { data, state } = game;
  const { history } = state;
  const { voteShare } = history.at(-1)!;
  const won = hasWon(voteShare);
  const figures = data.variables.flatMap(({ name, key }, index) =>
    key || index === data.budget.debt ? [{ name, index }] : [],
  );
  return (
    <main className={styles.page}>
      <section className={styles.result}>
        <h1 className={styles.country}>{data.name}</h1>
        <p className={won ? styles.won : styles.lost}>
          {won ? 'You won the election.' : 'You lost the election.'}
        </p>
        <Crowd voteShare={voteShare} reveal />
        <p className={styles.share}>Your share of the vote: {formatFigure(voteShare, 'share')}</p>
        <button type="button" className={styles.again} onClick={onNewGame}>
          New game
        </button>
      </section>
      <div className={styles.account}>
        <section>
          <h2>Approval</h2>
          {data.voterLayers.map((layer) => {
            const groups = data.voterGroups.filter((group) => group.layer === layer.id);
            const rows = groups.map(({ name, approval }) => ({ name, index: approval }));
            return (
              <TermTable
                key={layer.id}
                title={layer.name}
                data={data}
                history={history}
                rows={rows}
              />
            );
          })}
        </section>
        <section>
          <h2>The country</h2>
          <TermTable title="Key figures" data={data} history={history} rows={figures} />
        </section>
      </div>
      <p className={styles.seed}>Seed {state.seed}</p>
    </main>
  );
}

/** Lists variables with their value at the start and the end of the term, and the change. */
function TermTable(props: {
  title: string;
  data: GameData;
  history: TurnRecord[];
  /** The name to show, and the variable's place in `GameData.variables`. */
  rows: { name: string; index: number }[];
}): ReactElement {
  const { title, data, history, rows } = props;
  const start = history[0]!.values;
  const end = history.at(-1)!.values;
  /** One value; the debt also shows how large it is beside GDP. */
  const showValue = (values: number[], index: number): ReactElement => (
    <td>
      <BigFigure text={formatFigure(values[index]!, data.variables[index]!.unit)} />
      {index === data.budget.debt && (
        <small className={styles.note}>{formatShareOf(data, values[index]!, values)}</small>
      )}
    </td>
  );
  return (
    <table className={styles.table}>
      <thead>
        <tr>
          <th scope="col">{title}</th>
          <th scope="col">Start</th>
          <th scope="col">End</th>
          <th scope="col">Change</th>
        </tr>
      </thead>
      <tbody>
        {rows.map(({ name, index }) => {
          const { unit, better } = data.variables[index]!;
          return (
            <tr key={index}>
              <th scope="row">{name}</th>
              {showValue(start, index)}
              {showValue(end, index)}
              <td>
                <ChangeMark change={end[index]! - start[index]!} unit={unit} better={better} />
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
