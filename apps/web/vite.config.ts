import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Must match the GitHub Pages repository path: https://<user>.github.io/shelfmarks/
  base: '/shelfmarks/',
  build: {
    outDir: 'dist',
  },
  server: {
    port: 5555,
  },
});
