// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxt/eslint', '@nuxt/image', '@nuxt/ui'],
  css: ['~/assets/css/main.css'],
  app: {
    head: {
      title: 'IT Department',
      meta: [
        { name: 'description', content: 'IT Department Website' }
      ]
    }
  },

  runtimeConfig: {
    public: {
      apiURL: 'http://localhost:3001/api',
    },
  },
})
