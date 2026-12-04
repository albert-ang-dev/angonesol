<script setup lang="ts">
usePageSeo({
  title: 'Privacy Policy | ANGONESOL',
  description: 'How ANGONESOL LLC handles information you submit through angonesol.com, including the contact form.',
  path: '/privacy'
})
</script>

<template>
  <LegalPage title="Privacy Policy">
    <!-- PLACEHOLDER: replace with your actual privacy policy before launch. -->
    <p class="text-secondary">
      Our full privacy policy is being finalized and will be published here soon.
    </p>
    <h2 class="h5 fw-bold mt-4 mb-2">Contact form</h2>
    <p class="text-secondary">
      When you submit our contact form, your name, email address, the service you're
      interested in, and your message are sent to us through
      <a href="https://formspree.io/legal/privacy-policy" target="_blank" rel="noopener">Formspree</a>,
      a third-party form service that processes and stores the submission and emails it to
      us. We use this information only to respond to your inquiry.
    </p>
    <p class="text-secondary mb-0">
      Until the full policy is published, if you have questions about how information you
      submit through this website is handled, please reach out through our
      <NuxtLink to="/#contact">contact form</NuxtLink>.
    </p>
  </LegalPage>
</template>
