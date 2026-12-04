<script setup lang="ts">
const description =
  'ANGONESOL builds fast, mobile-first websites and custom web apps for small and medium businesses, and MVPs for startup founders. You own the code, content, and data.'

usePageSeo({
  title: 'ANGONESOL | Websites & Custom Web Apps for Small Businesses',
  description,
  path: '/'
})

const { siteUrl } = useRuntimeConfig().public

// Structured data so search engines understand who ANGONESOL is and what it offers.
useHead({
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'ProfessionalService',
        '@id': `${siteUrl}/#organization`,
        name: 'ANGONESOL LLC',
        alternateName: 'ANGONESOL',
        url: `${siteUrl}/`,
        logo: `${siteUrl}/icon-512.png`,
        image: `${siteUrl}/og-image.png`,
        description,
        knowsAbout: [
          'Website design and development',
          'Local SEO',
          'Custom web applications',
          'Internal business tools',
          'MVP development'
        ],
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Services',
          itemListElement: [
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Business Websites' } },
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Custom Web Apps & Internal Tools' } },
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Founder MVP Development' } }
          ]
        }
      })
    }
  ]
})
</script>

<template>
  <main>
    <HeroSection />
    <ServicesSection />
    <ShowcaseSection />
    <ProcessSection />
    <AboutSection />
    <ContactSection />
  </main>
</template>
