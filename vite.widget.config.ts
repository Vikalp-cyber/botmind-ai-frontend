import { defineConfig } from 'vite';
import path from 'path';

export default defineConfig({
  build: {
    lib: {
      entry: path.resolve(__dirname, 'widget/index.ts'),
      name: 'BotmindWidget',
      fileName: () => 'widget.js',
      formats: ['iife'],
    },
    outDir: 'dist-widget',
    emptyOutDir: true,
    cssCodeSplit: false,
    rollupOptions: {
      output: {
        extend: true,
      },
    },
  },
});
