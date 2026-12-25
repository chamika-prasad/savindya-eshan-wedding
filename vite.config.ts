import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Honour a PORT supplied by the environment (some preview/CI runners assign
// one); fall back to Vite's usual 5173 for local work.
const port = Number(process.env['PORT']) || 5173;

export default defineConfig({
  plugins: [react()],
  server: { port },
});
