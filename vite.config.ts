import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  const isGhStatic = process.env.GH_STATIC === '1';

  return {
    base: './',
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    ...(isGhStatic
      ? {
          build: {
            outDir: 'gh-pages',
            emptyOutDir: true,
            rollupOptions: {
              output: {
                entryFileNames: 'assets/portfolio.js',
                chunkFileNames: 'assets/[name]-[hash].js',
                assetFileNames: (assetInfo: {names?: string[]}) => {
                  if (assetInfo.names?.some((n: string) => n.endsWith('.css'))) {
                    return 'assets/portfolio.css';
                  }
                  return 'assets/[name]-[hash][extname]';
                },
              },
            },
          },
        }
      : {}),
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
