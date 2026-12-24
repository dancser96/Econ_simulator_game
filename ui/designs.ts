/**
 * The trial designs: each gives its own look to the four pages, and the address picks one. The
 * session and the saving stay in `App`, shared by all of them.
 */
import { ElectionPage } from './ElectionPage.tsx';
import { GamePage } from './GamePage.tsx';
import { PageFooter } from './PageFooter.tsx';
import { StartPage } from './StartPage.tsx';

/** The page components a design provides, with the same props as the present ones. */
export interface Design {
  StartPage: typeof StartPage;
  GamePage: typeof GamePage;
  ElectionPage: typeof ElectionPage;
  PageFooter: typeof PageFooter;
}

/** The present look. */
export const CLASSIC: Design = { StartPage, GamePage, ElectionPage, PageFooter };

// Imported only when asked for, so that a design's global stylesheet loads with that design alone.
/** Each design's name, with the function that loads it. */
export const DESIGNS: Record<string, () => Promise<Design>> = {
  /** The present four pages. */
  classic: () => Promise.resolve(CLASSIC),
  /** Loads the control design. */
  control: () => import('./designs/control/index.ts').then((m) => m.DESIGN),
  /** Loads the board design. */
  board: () => import('./designs/board/index.ts').then((m) => m.DESIGN),
};

/** The design the web address asks for, or classic; an unknown name throws. */
export function readDesignName(search: string): string {
  const name = new URLSearchParams(search).get('design') ?? 'classic';
  if (!Object.hasOwn(DESIGNS, name)) {
    const known = Object.keys(DESIGNS).join(', ');
    throw new Error(`Unknown design "${name}"; the valid names are ${known}`);
  }
  return name;
}
