import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/lunchbrothers/' : '/',
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.ico', 'punch_slider.jpg'],
      manifest: {
        name: 'Lunch Brothers',
        short_name: 'Lunch Bros',
        description: 'Tasty food puns for your favorite band names.',
        theme_color: '#f6c453',
        background_color: '#171a16',
        start_url: '/lunchbrothers/',
        scope: '/lunchbrothers/',
        display: 'standalone',
        icons: [{ src: 'favicon.ico', sizes: '64x64', type: 'image/x-icon' }],
      },
      workbox: {
        navigateFallbackDenylist: [/^\/lunchbrothers\/$/],
      },
    }),
  ],
  test: {
    environment: 'jsdom',
    setupFiles: './src/test/setup.js',
  },
}));
