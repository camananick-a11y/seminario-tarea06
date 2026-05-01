// vite.config.js
// Configuración multi-página para index.html y nuevo.html
import { defineConfig } from 'vite';
import { resolve }      from 'path';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main:  resolve(__dirname, 'index.html'),
        nuevo: resolve(__dirname, 'nuevo.html'),
      },
    },
  },
  server: {
    port: 5173,
  },
});
