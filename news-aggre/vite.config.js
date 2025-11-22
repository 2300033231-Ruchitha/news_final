import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/',   // ✔ FIXED — use root path for local development

  plugins: [react()],

  server: {
    port: 5173,
    strictPort: true,
    proxy: {
      '/api': {
        target: 'http://localhost:7073',
        changeOrigin: true,
        secure: false,
      },
    },
  },
});
