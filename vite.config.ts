/**
 * Build and test configuration. Vitest reads the same file, so one config serves both.
 * Tests run in two groups: "node" for pure code, and "browser" for files ending in
 * `.browser.test.tsx`, which need the machine's installed Chrome.
 */
import react from '@vitejs/plugin-react';
import { playwright } from '@vitest/browser-playwright';
import { defineConfig } from 'vitest/config';

const browserTests = 'ui/**/*.browser.test.tsx';

export default defineConfig({
  // Relative asset paths, so the built page also works from a subfolder, as on GitHub Pages.
  base: './',
  plugins: [react()],
  test: {
    projects: [
      {
        extends: true,
        test: {
          name: 'node',
          environment: 'node',
          include: ['sim/**/*.test.ts', 'runner/**/*.test.ts', 'ui/**/*.test.{ts,tsx}'],
          exclude: [browserTests],
        },
      },
      {
        extends: true,
        test: {
          name: 'browser',
          include: [browserTests],
          browser: {
            enabled: true,
            // The installed Chrome, so that nothing has to download a browser.
            provider: playwright({ launchOptions: { channel: 'chrome' } }),
            headless: true,
            instances: [{ browser: 'chromium' }],
          },
        },
      },
    ],
  },
});
