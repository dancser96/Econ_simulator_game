/** The result at the end of the term, and what changed between its start and its end. */
import type { ReactElement, ReactNode } from 'react';
import { hasWon } from '../../../sim/election.ts';
import type { GameData, TurnRecord } from '../../../sim/model.ts';
import { formatFigure, formatShareOf } from '../../format.ts';
import { readRange } from '../../LineChart.tsx';
import type { Game } from '../../session.ts';
import { CellMeter } from './CellMeter.tsx';
import styles from './ElectionPage.module.css';
import { Delta, Readout } from './Readout.tsx';
import { Sparkline } from './Sparkline.tsx';
import { ApprovalMeter } from './VoterMeters.tsx';

/** Says in words whether the government stays, because a rounded share can mislead. */
export function ElectionPage(props: { game: Game; onNewGame: () => void }): ReactElement {
  const { game, onNewGame } = props;
  const { data, state } = game;
  const { history } = state;
  const { voteShare, values } = history.at(-1)!;
  const won = hasWon(voteShare);
  const figures = data.variables.flatMap(({ name, key }, index) =>
    key || index === data.budget.debt ? [{ name, index }] : [],
  );
  return (
    <main className={styles.page}>
      <section className={won ? styles.won : styles.lost}>
        <p className={styles.country}>{data.name}</p>
        <h1>{won ? 'You won the election.' : 'You lost the election.'}</h1>
        <p className={styles.share}>
          Your share of the vote: <strong>{formatFigure(voteShare, 'share')}</strong>
        </p>
        <CellMeter
          value={voteShare}
          max={1}
          cells={50}
          tone={won ? 'good' : 'bad'}
          marks={[0.5]}
          tall
        />
        <p className={styles.half}>More than 50% wins the election.</p>
        <button type="button" onClick={onNewGame}>
          New game
        </button>
      </section>
      <section className={styles.account}>
        <h2>Approval</h2>
        {data.voterLayers.map((layer) => (
          <TermTable
            key={layer.id}
            title={layer.name}
            data={data}
            history={history}
            rows={data.voterGroups
              .filter((group) => group.layer === layer.id)
              .map(({ name, approval }) => ({ name, index: approval }))}
            draw={(index) => <ApprovalMeter approval={values[index]!} />}
          />
        ))}
      </section>
      <section className={styles.account}>
        <h2>The country</h2>
        <TermTable
          title="Key figures"
          data={data}
          history={history}
          rows={figures}
          draw={(index) => (
            <Sparkline
              values={history.map((record) => record.values[index]!)}
              unit={data.variables[index]!.unit}
              range={readRange(data.variables[index]!)}
              turns={data.termTurns}
            />
          )}
        />
      </section>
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
  /** The small drawing under a variable's name. */
  draw: (index: number) => ReactNode;
}): ReactElement {
  const { title, data, history, rows, draw } = props;
  const start = history[0]!.values;
  const end = history.at(-1)!.values;
  /** One value; the debt also shows how large it is beside GDP. */
  const showValue = (values: number[], index: number): ReactElement => (
    <td>
      <Readout value={values[index]!} unit={data.variables[index]!.unit} />
      {index === data.budget.debt && (
        <span className={styles.note}>{formatShareOf(data, values[index]!, values)}</span>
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
              <th scope="row">
                {name}
                {draw(index)}
              </th>
              {showValue(start, index)}
              {showValue(end, index)}
              <td>
                <Delta change={end[index]! - start[index]!} unit={unit} better={better} short />
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
