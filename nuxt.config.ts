import tailwindcss from '@tailwindcss/vite'

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@vercel/analytics'],

  vite: {
    plugins: [tailwindcss()],
  },

  css: ['~/assets/css/main.css'],

  app: {
    head: {
      title: 'Powerline Labs | Production web and mobile apps, built by one senior engineer',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content:
            'I build, maintain and extend production web and mobile apps, and I use AI coding agents to ship them faster without giving up control or quality. Fixed-price projects, and you work directly with the person building it.',
        },
        { name: 'theme-color', content: '#0F172A' },
        // Open Graph
        { property: 'og:type', content: 'website' },
        { property: 'og:url', content: 'https://powerlinelabs.com' },
        { property: 'og:title', content: 'Powerline Labs | Production web and mobile apps, built by one senior engineer' },
        {
          property: 'og:description',
          content:
            'I build, maintain and extend production web and mobile apps, and I use AI coding agents to ship them faster without giving up control or quality. Fixed-price projects, and you work directly with the person building it.',
        },
        // Twitter
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:title', content: 'Powerline Labs | Production web and mobile apps, built by one senior engineer' },
        {
          name: 'twitter:description',
          content: 'I build, maintain and extend production web and mobile apps, and I use AI coding agents to ship them faster without giving up control or quality. Fixed-price projects, and you work directly with the person building it.',
        },
      ],
      link: [
        { rel: 'icon', href: '/favicon.ico', sizes: '48x48' },
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600&family=Inter:wght@400;500;600&display=swap',
        },
      ],
    },
  },

  runtimeConfig: {
    resendApiKey: process.env.RESEND_API_KEY ?? '',
    contactToEmail: process.env.CONTACT_TO_EMAIL ?? '',
  },
})
