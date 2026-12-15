import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Chutki's Magical ONEderland — static site, deploys to Vercel as-is.
export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    target: 'es2020',
    chunkSizeWarningLimit: 900,
    assetsInlineLimit: 4096,
  },
  server: { host: true, port: 5173 },
  preview: { host: true, port: 4173 },
});
