import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig(({ mode }) => ({
  base: mode === 'production' ? '/oldnew/hisoft_f/frontend/exchange/dist/' : '/',
  plugins: [
    react(),
    tailwindcss(),
  ],
  server: {
    port: 5176,
    host: true,
  },
  build: {
    chunkSizeWarningLimit: 2000,
  },
}));
