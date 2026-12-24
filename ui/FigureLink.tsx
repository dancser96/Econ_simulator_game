/** Names anywhere on the page that open a panel: they read as links. */
import type { ReactElement, ReactNode } from 'react';
import styles from './FigureLink.module.css';
import type { Detail, Game } from './session.ts';

/** What every part of the detail panel about one figure or policy needs. */
export interface FigureProps {
  game: Game;
  /** Its place in the list in `GameData`. */
  index: number;
  /** Opens another panel, or closes this one with null. */
  onShow: (detail: Detail | null) => void;
}

/** A button that reads as a link. */
export function LinkButton(props: { onClick: () => void; children: ReactNode }): ReactElement {
  return (
    <button type="button" className={styles.link} onClick={props.onClick}>
      {props.children}
    </button>
  );
}

/**
 * The same for a name inside a line of text. It is a real link, because a browser cannot wrap a
 * button's words together with the words around it.
 */
export function TextLink(props: { onClick: () => void; children: ReactNode }): ReactElement {
  return (
    <a
      href="#"
      className={styles.link}
      onClick={(event) => {
        // The address stays as it is: the link only opens a panel.
        event.preventDefault();
        props.onClick();
      }}
    >
      {props.children}
    </a>
  );
}

/** A figure's name, which opens its panel. */
export function FigureLink({ game, index, onShow }: FigureProps): ReactElement {
  return (
    <LinkButton onClick={() => onShow({ kind: 'variable', index })}>
      {game.data.variables[index]!.name}
    </LinkButton>
  );
}
