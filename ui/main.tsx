/**
 * Browser entry point: mounts the app into the page.
 */
import { StrictMode } from 'react';
import type { ReactElement } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App.tsx';
import { DESIGNS, readDesignName } from './designs.ts';
import { readScenarioName } from './scenarios.ts';
import './theme.css';

const rootElement = document.getElementById('root');
if (rootElement === null) {
  throw new Error('index.html has no element with id "root", so the app cannot mount.');
}

createRoot(rootElement).render(<StrictMode>{await choosePage(window.location.search)}</StrictMode>);

/** The app in the design the address asks for, or why there is no such design. */
async function choosePage(search: string): Promise<ReactElement> {
  let design: string;
  try {
    design = readDesignName(search);
  } catch (error) {
    return (
      <>
        <pre role="alert">{(error as Error).message}</pre>
        <p>
          <a href="./">Open the classic design</a>
        </p>
      </>
    );
  }
  return <App scenario={readScenarioName(search)} design={await DESIGNS[design]!()} />;
}
