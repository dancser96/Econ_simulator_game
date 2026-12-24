/**
 * The board of a running game: the bar, alerts and the quarter's report across the top; below them
 * the rack of policies, the country's figures and the voters, and the quiet situations at the foot. A panel opens as a drawer.
 */
import type { Dispatch, ReactElement } from 'react';
import { DetailPanel } from '../../DetailPanel.tsx';
import type { Detail, Game, SessionAction } from '../../session.ts';
import { BudgetTile } from './BudgetTile.tsx';
import { FigureTiles } from './FigureTiles.tsx';
import styles from './GamePage.module.css';
import { PlanTile } from './PlanTile.tsx';
import { PolicyRack } from './PolicyRack.tsx';
import { QuarterReport } from './QuarterReport.tsx';
import { AlertStrips, WarningLights } from './Situations.tsx';
import { TopBar } from './TopBar.tsx';
import { VoterMeters } from './VoterMeters.tsx';

/** Lays out one quarter's decisions beside where the country stands. */
export function GamePage(props: {
  game: Game;
  /** What has its panel open. */
  detail: Detail | null;
  dispatch: Dispatch<SessionAction>;
}): ReactElement {
  const { game, detail, dispatch } = props;
  const { data, state } = game;
  const record = state.history.at(-1)!;
  /** Opens a panel, or closes the open one with null. */
  const onShow = (next: Detail | null): void => dispatch({ type: 'showDetail', detail: next });
  return (
    <>
      {/* The drawer hangs from the bar's wrapper, so it starts below a bar of any height. */}
      <div className={styles.top}>
        <TopBar game={game} onNextTurn={() => dispatch({ type: 'nextTurn' })} onShow={onShow} />
        <SectionLinks onFollow={() => onShow(null)} />
        {detail !== null && (
          <div className={styles.drawer}>
            {/* The key gives each panel a fresh scroll position. */}
            <div key={`${detail.kind}-${detail.index}`} className={styles.panel}>
              <DetailPanel game={game} detail={detail} onShow={onShow} />
            </div>
          </div>
        )}
      </div>
      <AlertStrips data={data} record={record} onShow={onShow} />
      <QuarterReport data={data} history={state.history} onShow={onShow} />
      <WarningLights data={data} record={record} onShow={onShow} on />
      <main className={styles.board}>
        <section id="policies" className={styles.rack}>
          <h2>Policies</h2>
          <PolicyRack game={game} dispatch={dispatch} />
        </section>
        <div id="plan" className={styles.country}>
          <PlanTile game={game} onShow={onShow} />
          <BudgetTile data={data} history={state.history} onShow={onShow} />
          <section id="figures">
            <h2 className={styles.hidden}>Key figures</h2>
            <FigureTiles data={data} history={state.history} onShow={onShow} />
          </section>
        </div>
        <section id="voters" className={styles.voters}>
          <h2>Voters</h2>
          <VoterMeters data={data} history={state.history} onShow={onShow} />
        </section>
      </main>
      <WarningLights data={data} record={record} onShow={onShow} on={false} />
    </>
  );
}

/** Jumps to the parts of the board, on a phone, where they stand below each other. */
function SectionLinks({ onFollow }: { onFollow: () => void }): ReactElement {
  return (
    <nav aria-label="Parts of the board" className={styles.links}>
      {['Policies', 'Plan', 'Figures', 'Voters'].map((name) => (
        <a key={name} href={`#${name.toLowerCase()}`} onClick={onFollow}>
          {name}
        </a>
      ))}
    </nav>
  );
}
