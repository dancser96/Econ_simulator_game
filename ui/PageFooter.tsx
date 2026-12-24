/** Credits the sources, and explains what the figures alone would not tell. */
import type { ReactElement } from 'react';
import { votersReact } from '../sim/election.ts';
import type { GameData } from '../sim/model.ts';
import styles from './PageFooter.module.css';

/** The foot of every page. */
export function PageFooter(props: { data: GameData }): ReactElement {
  const { data } = props;
  const comparedWith = data.variables[data.shareOf]!.name;
  return (
    <footer className={styles.footer}>
      {!votersReact(data) && <p>Voters do not react to anything yet in this scenario.</p>}
      <p>
        Money is shown in constant prices, so inflation does not change its value.
        {data.budget.debtErodedBy !== null &&
          ' The debt is the one exception: it is owed in the money of the day, so rising prices wear it away.'}
      </p>
      <p>
        A share of {comparedWith} can move even if you change nothing, because {comparedWith} itself
        moves. That is why the amount of money is the main figure.
      </p>
      {data.credit.map(({ text, url }) => (
        <p key={text}>
          {url === null ? (
            text
          ) : (
            // A new tab: leaving the page would close the game.
            <a href={url} target="_blank" rel="noreferrer">
              {text}
            </a>
          )}
        </p>
      ))}
    </footer>
  );
}
