import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// Relative base so the production build works from any path (e.g. GitHub Pages).
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
  server: { host: '0.0.0.0', port: 5173, allowedHosts: true },
  preview: { host: '0.0.0.0', port: 4173, allowedHosts: true },
  build: {
    // The corpus is the bulk of the bundle, so each series gets its own chunk.
    // Editing one series then changes one chunk's hash instead of all 4 MB of
    // it, which is what returning visitors actually re-download.
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('src/data/')) return;
          if (id.includes('/tales')) return 'data-tales';
          if (id.includes('/meetings')) return 'data-meetings';
          if (id.includes('/life')) return 'data-life';
        },
      },
    },
  },
});
