import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig(() => ({
  base: '/',
  server: {
    proxy: {
      '/api': 'http://127.0.0.1:3000',
    },
  },
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.ico'],
      manifest: {
        name: 'Lunch Brothers',
        short_name: 'Lunch Bros',
        description: 'Tasty food puns for your favorite band names.',
        theme_color: '#f6c453',
        background_color: '#171a16',
        start_url: '/',
        scope: '/',
        display: 'standalone',
        icons: [{ src: 'favicon.ico', sizes: '64x64', type: 'image/x-icon' }],
      },
      workbox: {},
    }),
  ],
  test: {
    environment: 'jsdom',
    setupFiles: './src/test/setup.js',
  },
}));
