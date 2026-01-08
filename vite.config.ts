import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  server: {
    proxy: {
      '/apiHarryPotter': {
        target: 'https://hp-api.onrender.com/api',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/apiHarryPotter/, ''),
      },
    },
  },
  plugins: [react(), tailwindcss()],
});
