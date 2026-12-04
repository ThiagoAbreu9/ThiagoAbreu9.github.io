import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

// Site de usuário do GitHub Pages: servido na raiz (base '/').
export default defineConfig({
  base: '/',
  plugins: [react()],
  define: {
    __BUILD_DATE__: JSON.stringify(new Date().toISOString()),
  },
  test: {
    environment: 'node',
  },
});
