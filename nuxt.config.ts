// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  css: ['bootstrap/dist/css/bootstrap.min.css', '~/assets/css/main.css'],
  runtimeConfig: {
    public: {
      // Public address of the live site, used for canonical URLs and social-share links.
      siteUrl: 'https://www.angonesol.com',
      // Formspree form ID for the contact form (the part after /f/ in your form's endpoint).
      // Set it here, or with the NUXT_PUBLIC_FORMSPREE_ID environment variable.
      formspreeId: 'xljbqqno'
    }
  },
  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      title: 'ANGONESOL | Websites & Custom Web Applications',
      link: [
        { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32x32.png' },
        { rel: 'icon', type: 'image/png', sizes: '192x192', href: '/icon-192.png' },
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' },
        { rel: 'manifest', href: '/site.webmanifest' }
      ],
      meta: [
        { name: 'theme-color', content: '#058a9c' },
        { property: 'og:site_name', content: 'ANGONESOL' },
        { property: 'og:type', content: 'website' },
        { property: 'og:locale', content: 'en_US' },
        { property: 'og:image', content: 'https://www.angonesol.com/og-image.png' },
        { property: 'og:image:width', content: '1200' },
        { property: 'og:image:height', content: '630' },
        { property: 'og:image:alt', content: 'ANGONESOL – Web Solutions Agency' },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:image', content: 'https://www.angonesol.com/og-image.png' }
      ]
    }
  }
})
