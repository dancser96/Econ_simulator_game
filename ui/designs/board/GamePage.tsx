/**
 * The page of a running game, laid out as a table: the money, the news and the voters lie on it,
 * and the player's hand of policy cards is nearest to the player, beside the plan.
 */
import type { Dispatch, ReactElement } from 'react';
import type { Detail, Game, SessionAction } from '../../session.ts';
import { BudgetScale } from './BudgetScale.tsx';
import { Drawer } from './Drawer.tsx';
import styles from './GamePage.module.css';
import { FigureTiles } from './FigureTiles.tsx';
import { PlanTray } from './PlanTray.tsx';
import { PolicyCards } from './PolicyCards.tsx';
import { QuarterCards } from './QuarterCards.tsx';
import { ActiveSituations, QuietSituations } from './Situations.tsx';
import { TurnStrip } from './TurnStrip.tsx';
import { VoterTable } from './VoterTable.tsx';

/** Lays out one quarter's decisions below where the country stands. */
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
      {/* The drawer hangs from the strip's wrapper, so it starts below a strip of any height. */}
      <div className={styles.top}>
        <TurnStrip game={game} onNextTurn={() => dispatch({ type: 'nextTurn' })} onShow={onShow} />
        {detail !== null && <Drawer game={game} detail={detail} onShow={onShow} />}
      </div>
      <main className={styles.table}>
        <ActiveSituations data={data} record={record} onShow={onShow} />
        <div className={styles.money}>
          <BudgetScale game={game} onShow={onShow} />
          <QuarterCards data={data} history={state.history} onShow={onShow} />
        </div>
        <VoterTable data={data} history={state.history} onShow={onShow} />
        <div className={styles.play}>
          <PolicyCards game={game} dispatch={dispatch} />
          <div className={styles.side}>
            <PlanTray game={game} onShow={onShow} />
            <FigureTiles data={data} history={state.history} onShow={onShow} />
          </div>
        </div>
        <QuietSituations data={data} record={record} onShow={onShow} />
      </main>
    </>
  );
}
