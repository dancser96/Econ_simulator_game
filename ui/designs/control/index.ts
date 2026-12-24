/** The control room: a slate board of tiles, meters and warning lights. */
import type { Design } from '../../designs.ts';
import './control.css';
import { ElectionPage } from './ElectionPage.tsx';
import { GamePage } from './GamePage.tsx';
import { PageFooter } from './PageFooter.tsx';
import { StartPage } from './StartPage.tsx';

export const DESIGN: Design = { StartPage, GamePage, ElectionPage, PageFooter };
