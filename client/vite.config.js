import { readFileSync } from 'node:fs';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// The root package.json is the only place the version is written
const { version } = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));

// Vercel sets VERCEL_ENV to "production" for main and "preview" for every other branch
const label = { production: '', preview: ' beta' }[process.env.VERCEL_ENV] ?? ' dev';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  define: { __APP_VERSION__: JSON.stringify(`v${version}${label}`) },
  server: {
    port: 5173,
    proxy: { '/api': 'http://localhost:5000' },
  },
});