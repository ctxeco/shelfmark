// SPDX-License-Identifier: Apache-2.0
//
// Vite config for the demo web app. Run from demo/ as `vite web` /
// `vite build web` — this file sits in the app root. Dev: the server here
// proxies /api to the Fastify server on :8787, so the browser sees ONE
// origin and PUBLIC_BASE_URL=http://localhost:5173 covers both the pages
// and the OAuth callback. Build: emits to demo/dist/web, which the Fastify
// server serves statically when it exists.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import react from '@vitejs/plugin-react';
import autoprefixer from 'autoprefixer';
import tailwindcss from '@tailwindcss/postcss';
import { defineConfig } from 'vite';

const webRoot = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  plugins: [react()],
  build: {
    outDir: path.resolve(webRoot, '..', 'dist', 'web'),
    emptyOutDir: true,
  },
  css: {
    postcss: {
      plugins: [
        tailwindcss(),
        autoprefixer(),
      ],
    },
  },
  server: {
    proxy: {
      '/api': { target: 'http://localhost:8787', changeOrigin: false },
    },
  },
});
