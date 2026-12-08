import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Relative URLs, so the build works at / and at /css-picture-frame/ on GitHub Pages.
  base: './',
  server: { port: 3000 },
  build: { outDir: 'build' },
  test: { environment: 'jsdom', globals: true },
});
