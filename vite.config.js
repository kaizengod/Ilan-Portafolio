import {defineConfig} from 'vite';

// Página única: index.html (HTML + JS clásico). Vite compila Tailwind y copia /public a dist/.
export default defineConfig({
  build: {outDir: 'dist', emptyOutDir: true},
});
