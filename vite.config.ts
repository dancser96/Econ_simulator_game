/**
 * Build and test configuration. Vitest reads the same file, so one config serves both.
 */
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [react()],
  test: { environment: 'node', include: ['sim/**/*.test.ts', 'ui/**/*.test.{ts,tsx}'] },
});
