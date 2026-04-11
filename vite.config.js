import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import { fileURLToPath, URL } from 'node:url';
import { VitePWA } from 'vite-plugin-pwa';
export default defineConfig({
    base: '/markdown-preview/',
    plugins: [
        vue(),
        VitePWA({
            registerType: 'autoUpdate',
            includeAssets: ['vite.svg'],
            manifest: {
                name: 'Markdown Preview',
                short_name: 'MD Preview',
                description: 'Markdown Document Preview Application',
                theme_color: '#6366f1',
                background_color: '#f1f5f9',
                display: 'standalone',
                icons: [
                    {
                        src: '/vite.svg',
                        sizes: 'any',
                        type: 'image/svg+xml',
                        purpose: 'any maskable'
                    }
                ]
            },
            workbox: {
                globPatterns: ['**/*.{js,css,html,ico,png,svg,woff2}'],
                // Offline-first strategy for app shell
                navigateFallback: 'index.html',
                navigateFallbackDenylist: [/^\/api\//],
                // Precache all static assets
                maximumFileSizeToCacheInBytes: 5 * 1024 * 1024,
                runtimeCaching: [
                    // Google Fonts - Cache First
                    {
                        urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
                        handler: 'CacheFirst',
                        options: {
                            cacheName: 'google-fonts-cache',
                            expiration: {
                                maxEntries: 10,
                                maxAgeSeconds: 60 * 60 * 24 * 365
                            },
                            cacheableResponse: {
                                statuses: [0, 200]
                            }
                        }
                    },
                    // Google Fonts Static - Cache First
                    {
                        urlPattern: /^https:\/\/fonts\.gstatic\.com\/.*/i,
                        handler: 'CacheFirst',
                        options: {
                            cacheName: 'gstatic-fonts-cache',
                            expiration: {
                                maxEntries: 10,
                                maxAgeSeconds: 60 * 60 * 24 * 365
                            },
                            cacheableResponse: {
                                statuses: [0, 200]
                            }
                        }
                    },
                    // KaTeX fonts - Cache First (for math rendering)
                    {
                        urlPattern: /\/fonts\/KaTeX-.*\.(woff2?|ttf)$/i,
                        handler: 'CacheFirst',
                        options: {
                            cacheName: 'katex-fonts-cache',
                            expiration: {
                                maxEntries: 20,
                                maxAgeSeconds: 60 * 60 * 24 * 365
                            },
                            cacheableResponse: {
                                statuses: [0, 200]
                            }
                        }
                    },
                    // highlight.js - Cache First
                    {
                        urlPattern: /\/highlight\..*\.js$/i,
                        handler: 'CacheFirst',
                        options: {
                            cacheName: 'highlightjs-cache',
                            expiration: {
                                maxEntries: 5,
                                maxAgeSeconds: 60 * 60 * 24 * 30
                            },
                            cacheableResponse: {
                                statuses: [0, 200]
                            }
                        }
                    },
                    // html2pdf.js - Cache First (large library)
                    {
                        urlPattern: /\/html2pdf.*\.js$/i,
                        handler: 'CacheFirst',
                        options: {
                            cacheName: 'html2pdf-cache',
                            expiration: {
                                maxEntries: 2,
                                maxAgeSeconds: 60 * 60 * 24 * 30
                            },
                            cacheableResponse: {
                                statuses: [0, 200]
                            }
                        }
                    },
                    // API requests - Network First with cache fallback
                    {
                        urlPattern: /^\/tarsier-platform\/.*/i,
                        handler: 'NetworkFirst',
                        options: {
                            cacheName: 'api-cache',
                            expiration: {
                                maxEntries: 50,
                                maxAgeSeconds: 60 * 5 // 5 minutes
                            },
                            networkTimeoutSeconds: 10,
                            cacheableResponse: {
                                statuses: [0, 200]
                            }
                        }
                    }
                ]
            },
            // Dev mode helpers
            devOptions: {
                enabled: true
            }
        })
    ],
    resolve: {
        alias: {
            '@': fileURLToPath(new URL('./src', import.meta.url))
        }
    },
    server: {
        port: 5188,
        host: true,
        proxy: {
            '/tarsier-platform': {
                target: 'http://10.100.30.196',
            }
        }
    }
});
