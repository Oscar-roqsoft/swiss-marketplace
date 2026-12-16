export default defineNuxtConfig({
  compatibilityDate: '2024-04-03',
  
  devtools: {
  enabled: false,
  },
  
  ssr: true,
  debug: false,
  
  srcDir: 'src',
  
  modules: [
  'nuxtjs-naive-ui',
  '@pinia/nuxt',
  '@pinia-plugin-persistedstate/nuxt',
  ],
  
  css: ['~/assets/css/main.css'],
  
  postcss: {
  plugins: {
  tailwindcss: {},
  autoprefixer: {},
  },
  },
  
  build: {
    transpile: ['naive-ui', 'vueuc'],
  },
  
  app: {
  head: {
  title: 'swiss marketplace',
  titleTemplate: '%s | swiss marketplace',
  
  
    htmlAttrs: {
      lang: 'en',
    },
  
    meta: [
      {
        name: 'description',
        content:
          'Explore swiss marketplace, a digital platform for cryptocurrency and blockchain services.',
      },
      {
        name: 'robots',
        content: 'index, follow',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        property: 'og:site_name',
        content: 'swiss marketplace',
      },
      {
        property: 'og:type',
        content: 'website',
      },
      {
        property: 'og:title',
        content: 'swiss marketplace',
      },
      {
        property: 'og:description',
        content:
          'Explore swiss marketplace, a digital platform for cryptocurrency and blockchain services.',
      },
      {
        property: 'og:url',
        content: '',
      },
    ],

  
    link: [
      {
        rel: 'icon',
        type: 'image/png',
        href: '/q.png',
      },
      {
        rel: 'canonical',
        href: '',
      },
    ],

    script: [
      {
        tagPosition: 'head',
        innerHTML: `
          (function () {
            try {
              var stored = localStorage.getItem('emox-theme');
              var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
              var dark = stored ? stored === 'dark' : prefersDark;
              if (dark) document.documentElement.classList.add('dark');
            } catch (e) {}
          })();
        `
      }
    ]
  },

  
  },
  
  runtimeConfig: {
  public: {
  // smartsuppKey: process.env.NUXT_PUBLIC_SMARTSUPP_KEY,
  },
  },
  })
