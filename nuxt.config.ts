// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  css: ['bootstrap/dist/css/bootstrap.min.css', '~/assets/css/main.css'],
  runtimeConfig: {
    public: {
      // Formspree form ID for the contact form (the part after /f/ in your form's endpoint).
      // Set it here, or with the NUXT_PUBLIC_FORMSPREE_ID environment variable.
      formspreeId: 'xljbqqno'
    }
  },
  app: {
    head: {
      title: 'ANGONESOL | Websites & Custom Web Applications',
      link: [
        { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32x32.png' },
        { rel: 'icon', type: 'image/png', sizes: '192x192', href: '/icon-192.png' },
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' },
        { rel: 'manifest', href: '/site.webmanifest' }
      ],
      meta: [{ name: 'theme-color', content: '#058a9c' }]
    }
  }
})
