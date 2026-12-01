import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/Skyla-luxury-travel/',
  plugins: [react()],
  server: {
    port: 5175,
    watch: {
      ignored: ['**/node_modules/**']
    },
    proxy: {
      '/api': {
        target: 'http://127.0.0.1:8000',
        changeOrigin: true
      }
    }
  }
});
