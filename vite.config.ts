import path from 'path';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
    // Keep a single React copy when consuming the local file: package.
    dedupe: ['react', 'react-dom'],
  },
  // optimizeDeps: {
  //   include: ['react-creative-text'],
  // },
  server: {
    port: 1010,
    open: true,
    fs: {
      allow: [path.resolve(__dirname, '..')],
    },
  },
});
