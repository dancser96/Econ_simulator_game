/** The whole page: holds the session, picks what to show, and saves and continues the game. */
import { useMemo, useReducer, useState } from 'react';
import type { Dispatch, ReactElement } from 'react';
import { isOver, startGame } from '../sim/game.ts';
import type { GameData } from '../sim/model.ts';
import { playRun } from '../sim/playRun.ts';
import styles from './App.module.css';
import { CLASSIC } from './designs.ts';
import type { Design } from './designs.ts';
import { DesignTrial } from './DesignTrial.tsx';
import { openScenario } from './scenarios.ts';
import { START_SESSION, updateSession } from './session.ts';
import type { Detail, Game, Session, SessionAction } from './session.ts';
import { deleteSave, readSave, saveGame } from './storage.ts';

const HIGHEST_SEED = 999_999;
const NOT_SAVED = 'This game is not being saved, because the browser does not allow it.';
const SAVE_DROPPED = 'The saved game no longer works, so it was deleted.';

/** Shows the start page, the game or the election, or why the scenario does not load. */
export function App(props: { scenario: string; design?: Design }): ReactElement {
  const { scenario, design = CLASSIC } = props;
  const [session, dispatch] = useReducer(updateSession, START_SESSION);
  /** One line above the page about the save, when something is wrong with it. */
  const [notice, setNotice] = useState<string | null>(null);
  // Without this every render, so every slider step, would parse the data files again (35–58 ms).
  const opened = useMemo(() => tryOpenScenario(scenario), [scenario]);
  if (typeof opened === 'string') return <LoadError message={opened} />;

  const { game, detail } = session;
  const data = game?.data ?? opened;

  /** Passes an action on to the reducer, and saves the game when the action played a turn. */
  const act = (action: SessionAction): void => {
    dispatch(action);
    if (action.type !== 'nextTurn') return;
    // The quarter's results stand at the top of the page.
    window.scrollTo(0, 0);
    setNotice(saveTurn(session, action));
  };
  /** Starts the country on the page with a fresh seed; the old save stays until a turn is played. */
  const startNewGame = (): void => {
    setNotice(null);
    const state = startGame(data, drawSeed());
    dispatch({ type: 'openGame', scenario: game?.scenario ?? scenario, data, state });
    window.scrollTo(0, 0);
  };
  /** Opens the saved game, or drops a save that does not play. */
  const continueGame = (): void => {
    try {
      dispatch({ type: 'openGame', ...replaySave() });
      window.scrollTo(0, 0);
    } catch (error) {
      console.warn('The save was dropped:', error);
      deleteSave();
      setNotice(SAVE_DROPPED);
    }
  };

  return (
    <>
      <DesignTrial />
      <Notice text={notice} />
      <CurrentPage
        design={design}
        game={game}
        detail={detail}
        name={data.name}
        onNewGame={startNewGame}
        onContinue={continueGame}
        dispatch={act}
      />
      <design.PageFooter data={data} />
    </>
  );
}

/** The line about the save, when there is one. */
function Notice({ text }: { text: string | null }): ReactElement | null {
  if (text === null) return null;
  return (
    <p role="status" className={styles.notice}>
      {text}
    </p>
  );
}

/** Saves the game as the action leaves it; returns the line to show when the browser refuses. */
function saveTurn(session: Session, action: SessionAction): string | null {
  // The reducer may not save. It is pure, so asking it here gives the session it will return.
  const { scenario, state } = updateSession(session, action).game!;
  const { seed, actions } = state;
  return saveGame({ scenario, seed, actions }) ? null : NOT_SAVED;
}

/** The page the session calls for: the start page, the running game or the election. */
function CurrentPage(props: {
  design: Design;
  game: Game | null;
  detail: Detail | null;
  /** The name of the country on the start page. */
  name: string;
  onNewGame: () => void;
  onContinue: () => void;
  dispatch: Dispatch<SessionAction>;
}): ReactElement {
  const { design, game, detail, name, onNewGame, onContinue, dispatch } = props;
  if (game === null) {
    return (
      <design.StartPage
        name={name}
        continueLabel={labelContinue()}
        onNewGame={onNewGame}
        onContinue={onContinue}
      />
    );
  }
  return isOver(game.data, game.state) ? (
    <design.ElectionPage game={game} onNewGame={onNewGame} />
  ) : (
    <design.GamePage game={game} detail={detail} dispatch={dispatch} />
  );
}

/** Why the address's country does not load, with a way back to the default one. */
function LoadError({ message }: { message: string }): ReactElement {
  return (
    <>
      {/* The loader puts each problem on its own line. */}
      <pre role="alert">{message}</pre>
      <p>
        <a href="./">Open the default country</a>
      </p>
    </>
  );
}

/** Loads a scenario, or returns the message that says why it does not load. */
function tryOpenScenario(name: string): GameData | string {
  try {
    return openScenario(name);
  } catch (error) {
    return (error as Error).message;
  }
}

/** A fresh seed, short enough to retype for the runner; drawn outside the pure reducer. */
function drawSeed(): number {
  return 1 + Math.floor(Math.random() * HIGHEST_SEED);
}

/**
 * What "Continue" opens, or null without a save. A save that cannot be read or loaded keeps the
 * plain word: pressing the button then explains it.
 */
function labelContinue(): string | null {
  try {
    const save = readSave();
    if (save === null) return null;
    const { name, termTurns } = openScenario(save.scenario);
    const played = save.actions.length;
    const where = played >= termTurns ? 'the election' : `turn ${played + 1} of ${termTurns}`;
    return `Continue: ${name}, ${where}`;
  } catch {
    return 'Continue';
  }
}

/** Plays the saved game again up to where it stood; throws when that is not possible. */
function replaySave(): Pick<Game, 'scenario' | 'data' | 'state'> {
  // "Continue" is only offered when there is a save.
  const { scenario, seed, actions } = readSave()!;
  const data = openScenario(scenario);
  return { scenario, data, state: playRun(data, seed, actions, actions.length) };
}
