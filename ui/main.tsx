/**
 * Browser entry point: mounts the app into the page.
 */
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';

const rootElement = document.getElementById('root');
if (rootElement === null) {
  throw new Error('index.html has no element with id "root", so the app cannot mount.');
}

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
