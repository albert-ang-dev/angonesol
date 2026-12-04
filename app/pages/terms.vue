<script setup lang="ts">
usePageSeo({
  title: 'Terms of Use | ANGONESOL',
  description: 'The terms that govern your use of angonesol.com, the website of ANGONESOL LLC.',
  path: '/terms'
})

const lastUpdated = 'December 2, 2026'

// The US state where ANGONESOL LLC is registered, e.g. 'New York'.
// While empty, the governing-law section refers to it generically.
const governingState = ''

const governingLaw = governingState
  ? `the laws of the State of ${governingState}`
  : 'the laws of the state in which ANGONESOL LLC is organized'
</script>

<template>
  <LegalPage title="Terms of Use">
    <p class="small text-body-tertiary mb-4">Last updated: {{ lastUpdated }}</p>

    <p class="text-secondary">
      These Terms of Use govern your use of angonesol.com (the "Site"), operated by
      ANGONESOL LLC ("ANGONESOL", "we", "us"). By accessing or using the Site, you agree to
      these Terms. If you do not agree, please do not use the Site.
    </p>

    <h2 class="h5 fw-bold mt-5 mb-2">1. Client services are covered by a separate agreement</h2>
    <p class="text-secondary">
      These Terms apply only to your use of the Site. Any website, software, or other
      services we provide are governed by a separate written agreement signed with each
      client. If that agreement conflicts with these Terms, the agreement controls.
    </p>

    <h2 class="h5 fw-bold mt-5 mb-2">2. Information only</h2>
    <p class="text-secondary">
      Content on the Site, including descriptions of our services, processes, and any
      pricing, is provided for general information only. It is not an offer, a quote, or a
      guarantee of any particular result. Project scope, timelines, and fees are agreed in
      writing before any work begins.
    </p>

    <h2 class="h5 fw-bold mt-5 mb-2">3. Contact form</h2>
    <p class="text-secondary">
      Submitting our contact form does not create a client relationship or obligate either
      party to proceed with a project. Please do not send passwords, financial details, or
      other confidential information through the form. How we handle the information you
      submit is described in our <NuxtLink to="/privacy">Privacy Policy</NuxtLink>.
    </p>

    <h2 class="h5 fw-bold mt-5 mb-2">4. Acceptable use</h2>
    <p class="text-secondary">
      You agree not to use the Site to send spam or unlawful content, to attempt to gain
      unauthorized access to the Site or its systems, to interfere with its operation, or to
      scrape or copy its content in bulk.
    </p>

    <h2 class="h5 fw-bold mt-5 mb-2">5. Our content</h2>
    <p class="text-secondary">
      The Site and its content, including text, graphics, the ANGONESOL name and logo, and
      the Site's design and code, are owned by ANGONESOL LLC and protected by intellectual
      property laws. You may view and share links to the Site, but you may not copy,
      reproduce, or reuse its content without our written permission.
    </p>

    <h2 class="h5 fw-bold mt-5 mb-2">6. Client work and third-party names</h2>
    <p class="text-secondary">
      Projects shown on the Site are displayed with the permission of the clients
      involved. Client names, logos, and other trademarks belong to their respective owners,
      and their appearance on the Site does not imply endorsement beyond the work described.
    </p>

    <h2 class="h5 fw-bold mt-5 mb-2">7. Links to other websites</h2>
    <p class="text-secondary">
      The Site may link to websites operated by others, including client websites and
      service providers. We do not control and are not responsible for their content,
      policies, or practices.
    </p>

    <h2 class="h5 fw-bold mt-5 mb-2">8. No warranties</h2>
    <p class="text-secondary">
      The Site is provided "as is" and "as available." To the fullest extent permitted by
      law, we make no warranties of any kind, express or implied, about the Site, including
      that it will be accurate, uninterrupted, secure, or error-free.
    </p>

    <h2 class="h5 fw-bold mt-5 mb-2">9. Limitation of liability</h2>
    <p class="text-secondary">
      To the fullest extent permitted by law, ANGONESOL LLC will not be liable for any
      indirect, incidental, special, consequential, or punitive damages, or any loss of
      data, profits, or business, arising from your use of or inability to use the Site.
    </p>

    <h2 class="h5 fw-bold mt-5 mb-2">10. Governing law</h2>
    <p class="text-secondary">
      These Terms are governed by {{ governingLaw }}, without regard to its conflict-of-law
      rules.
    </p>

    <h2 class="h5 fw-bold mt-5 mb-2">11. Changes to these Terms</h2>
    <p class="text-secondary">
      We may update these Terms from time to time. Changes take effect when posted on this
      page, and the "Last updated" date above will reflect the latest version. Continuing
      to use the Site after a change means you accept the updated Terms.
    </p>

    <h2 class="h5 fw-bold mt-5 mb-2">12. Contact</h2>
    <p class="text-secondary mb-0">
      Questions about these Terms? Reach us through our
      <NuxtLink to="/#contact">contact form</NuxtLink>.
    </p>
  </LegalPage>
</template>
