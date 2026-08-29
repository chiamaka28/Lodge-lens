import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { tanstackRouter } from '@tanstack/router-plugin/vite';
import path from 'path';

export default defineConfig({
  plugins: [
    react(), // 1. CRITICAL: React transformation must happen first!
    tanstackRouter({
      target: 'react',
      autoCodeSplitting: false,
      routesDirectory: './src/routes',
    }), // 2. TanStack handles routing and code-splitting next
    tailwindcss(),
  ],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, './src'),
    },
    // Forces Vite to resolve exactly one shared module copy for hooks
    dedupe: ['react', 'react-dom'],
  },
  build: {
    minify: 'esbuild',
  },
});
