// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  devtools: { enabled: true },

  // SSR enabled by default
  ssr: true,

  // TypeScript configuration
  typescript: {
    strict: true,
    typeCheck: false, // Disable during dev to avoid vue-tsc errors
  },

  // CSS configuration
  css: ['~/core/assets/styles/main.scss'],

  // Modules
  modules: [
    '@pinia/nuxt',
    '@nuxtjs/i18n',
  ],

  // Runtime config
  runtimeConfig: {
    // Private keys (only available on server-side)
    apiSecret: process.env.API_SECRET,
    
    // Public keys (exposed to client-side)
    public: {
      apiBase: process.env.API_BASE_URL || 'http://localhost:3000/api',
      appName: process.env.APP_NAME || 'QR Menu',
      appUrl: process.env.APP_URL || 'http://localhost:3000',
    },
  },

  // i18n configuration
  i18n: {
    locales: [
      {
        code: 'tr',
        iso: 'tr-TR',
        file: 'tr.json',
        name: 'Türkçe',
      },
      {
        code: 'en',
        iso: 'en-US',
        file: 'en.json',
        name: 'English',
      },
    ],
    lazy: true,
    langDir: 'core/locales',
    defaultLocale: 'tr',
    strategy: 'prefix_except_default',
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: 'i18n_redirected',
      redirectOn: 'root',
    },
    vueI18n: './i18n.config.ts',
  },

  // App configuration
  app: {
    head: {
      htmlAttrs: {
        lang: 'tr',
      },
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1',
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
      ],
    },
    pageTransition: { name: 'page', mode: 'out-in' },
  },

  // Experimental features to fix hydration
  experimental: {
    payloadExtraction: false,
  },

  // Build optimization
  nitro: {
    compressPublicAssets: true,
  },

  // Vite configuration
  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: '@use "@/core/assets/styles/theme.scss" as *;',
        },
      },
    },
    optimizeDeps: {
      force: true,
    },
    resolve: {
      dedupe: ['vue', 'vue-router'],
    },
  },

  // Alias configuration for core layer
  alias: {
    '@core': './core',
  },

  // Components auto-import from core
  components: [
    {
      path: '~/core/components',
      pathPrefix: false,
    },
  ],

  compatibilityDate: '2026-01-21',
})