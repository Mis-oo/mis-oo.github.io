import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Set VITE_BASE (for example "/portfolio/") when hosting under a sub-path.
export default defineConfig({
  base: process.env.VITE_BASE ?? '/',
  plugins: [react()],
  build: {
    target: 'es2020',
    cssCodeSplit: false,
    assetsInlineLimit: 4096,
    sourcemap: false,
  },
});
