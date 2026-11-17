import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:3001',
        changeOrigin: true,
      },
    },
    allowedHosts: [
      'cold-masks-tickle.loca.lt',
      'breezy-games-watch.loca.lt',
      '.loca.lt',
    ]
  },
  preview: {
    host: '0.0.0.0',
    port: 5173,
    allowedHosts: [
      'cold-masks-tickle.loca.lt',
      'mean-sides-try.loca.lt',
    ],
  },
});
