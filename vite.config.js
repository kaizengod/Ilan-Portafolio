import {defineConfig} from 'vite';
import {resolve} from 'node:path';

// Dos páginas: index.html (español) y en/index.html (inglés, generada con `npm run i18n`).
// Vite compila Tailwind y copia /public a dist/.
export default defineConfig({
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {input: {es: resolve(import.meta.dirname, 'index.html'), en: resolve(import.meta.dirname, 'en/index.html')}},
  },
});
