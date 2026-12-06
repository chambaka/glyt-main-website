import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    vue(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: [
        'favicon.svg',
        'golyt-logo.png',
        'icons/apple-touch-icon.png',
        'icons/pwa-192.png',
        'icons/pwa-512.png',
        'images/hero-safari.jpg',
        'images/card-safari.jpg',
        'images/card-zanzibar.jpg'
      ],
      manifest: {
        name: 'GoLyt',
        short_name: 'GoLyt',
        description:
          'Arrive at Kilimanjaro, safari travel-light, luggage delivered to your Zanzibar hotel.',
        theme_color: '#062b4f',
        background_color: '#062b4f',
        display: 'standalone',
        orientation: 'portrait-primary',
        start_url: '/#/home',
        scope: '/',
        lang: 'en',
        categories: ['travel', 'lifestyle'],
        icons: [
          {
            src: '/icons/pwa-192.png',
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: '/icons/pwa-512.png',
            sizes: '512x512',
            type: 'image/png'
          },
          {
            src: '/icons/pwa-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable'
          }
        ]
      },
      workbox: {
        navigateFallback: '/index.html',
        globPatterns: ['**/*.{js,css,html,ico,png,svg,jpg,webp,woff2}']
      },
      devOptions: {
        enabled: false
      }
    })
  ],
  server: {
    port: 5185,
    proxy: {
      '/api': 'http://localhost:8070',
      '/track': 'http://localhost:8070'
    }
  }
})
