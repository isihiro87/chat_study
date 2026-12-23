import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { VitePWA } from 'vite-plugin-pwa';
import { visualizer } from 'rollup-plugin-visualizer';

export default defineConfig({
  plugins: [
    tailwindcss(),
    react(),
    // 画像の圧縮はビルドでは行わない。コミット時に scripts/optimize-images.mjs が1回だけ行う
    VitePWA({
      registerType: 'autoUpdate',
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,svg,webp,woff,woff2}'],
        // /typing（タイプでスタディ）と /mubista はSWで先読み保存しない。保存すると公開しても
        // 一度来た人には古いページが出続ける（2026-12-22 に /typing で数日前の版が出ていた）
        globIgnores: ['**/node_modules/**/*', 'typing/**', 'mubista/**'],
        // 静的同梱した /typing（外部タイピングアプリ）と、/mubista（Firebase Hosting へ
        // プロキシする外部の授業動画アプリ「ムビスタ」）はSWのSPAフォールバックで奪わない
        navigateFallbackDenylist: [
          /^\/(?:practice|game|flashcards)(?:\/|$)/,
          /^\/typing\//,
          /^\/mubista\//,
        ],
        maximumFileSizeToCacheInBytes: 3 * 1024 * 1024, // 3MB
        runtimeCaching: [
          {
            urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
            handler: 'CacheFirst',
            options: {
              cacheName: 'google-fonts-cache',
              expiration: { maxEntries: 10, maxAgeSeconds: 60 * 60 * 24 * 365 },
            },
          },
          {
            urlPattern: /^https:\/\/fonts\.gstatic\.com\/.*/i,
            handler: 'CacheFirst',
            options: {
              cacheName: 'gstatic-fonts-cache',
              expiration: { maxEntries: 10, maxAgeSeconds: 60 * 60 * 24 * 365 },
            },
          },
        ],
      },
      manifest: {
        name: 'チャットでスタディ',
        short_name: 'チャトスタ',
        description: '中学生のためのスマホ学習サイト',
        start_url: '/',
        display: 'standalone',
        background_color: '#FAF9F7',
        theme_color: '#F59E0B',
        icons: [
          { src: '/favicon.ico', sizes: '48x48', type: 'image/x-icon' },
          { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
        ],
      },
    }),
    visualizer({
      filename: 'dist/stats.html',
      open: false,
      gzipSize: true,
    }),
  ],
  resolve: {
    alias: {
      '@': '/src',
    },
  },
});
