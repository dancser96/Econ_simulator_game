/** The board design, "the cabinet table": the budget as a board game, with policies as cards. */
import type { Design } from '../../designs.ts';
import './board.css';
import { ElectionPage } from './ElectionPage.tsx';
import { GamePage } from './GamePage.tsx';
import { PageFooter } from './PageFooter.tsx';
import { StartPage } from './StartPage.tsx';

export const DESIGN: Design = { StartPage, GamePage, ElectionPage, PageFooter };
