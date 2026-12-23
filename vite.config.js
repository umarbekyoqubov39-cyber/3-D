import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    // The lazily-loaded 3D viewer chunk (three.js) is ~700 kB raw / ~176 kB gzip
    // and is only requested on profile pages, so the default warning is expected.
    chunkSizeWarningLimit: 800,
  },
});
