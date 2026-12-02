<script setup lang="ts">
type Track = {
  id: string
  label: string
  audience: string
  title: string
  focus: string
  examples: string[]
  pitch: string
  cta: string
  variant: 'deep' | 'brand' | 'ink'
}

const tracks: Track[] = [
  {
    id: 'websites',
    label: 'Track A',
    audience: 'For Small & Medium Businesses',
    title: 'Business Websites',
    focus:
      'A fast, professional website built for your business, drawing on design patterns proven to turn visitors into calls, bookings, and quote requests, and optimized for local search.',
    examples: [
      'Custom-built, mobile-first websites',
      'Designs informed by proven, high-converting layouts',
      'Local SEO & Google Business Profile setup',
      'Contact, quote & booking forms',
      'Hosting, security & ongoing care plans'
    ],
    pitch:
      'Proven design ideas, built for you. You own the code, the content, and the data, with no page-builder lock-in.',
    cta: 'Get a Website',
    variant: 'deep'
  },
  {
    id: 'smb',
    label: 'Track B',
    audience: 'For Small & Medium Businesses',
    title: 'Custom Web Apps & Internal Tools',
    focus:
      'Replace messy spreadsheets, disconnected tools, and repetitive manual workflows with web applications tailored to your business.',
    examples: [
      'Custom client portals',
      'Booking & scheduling engines',
      'Inventory & operations dashboards',
      'Automated quoting tools',
      'API & database integrations'
    ],
    pitch:
      'Built around how your team actually works—fast, reliable, and owned by your business without bloated per-seat SaaS fees.',
    cta: 'Streamline Your Operations',
    variant: 'brand'
  },
  {
    id: 'founders',
    label: 'Track C',
    audience: 'For Founders',
    title: 'Founder Collaborations & MVP Product Studio',
    focus:
      'Partner with us to validate, architect, and ship new software products—from zero to launch.',
    examples: [
      'Rapid MVP builds',
      'Full-stack web applications',
      'Technical architecture',
      'Co-building early-stage solutions to emerging problems'
    ],
    pitch:
      'Move from idea to working product quickly with a hands-on engineering partner focused on real user adoption.',
    cta: 'Build Your MVP',
    variant: 'ink'
  }
]
</script>

<template>
  <section id="solutions" class="services py-5">
    <div class="container py-lg-5">
      <div class="text-center mb-5 mx-auto section-intro">
        <p class="eyebrow text-uppercase fw-bold mb-2">Solutions</p>
        <h2 class="fw-bold display-6 mb-3">Three ways we help you build</h2>
        <p class="text-secondary fs-5 mb-0">
          Whether you need a website that brings in customers, software that runs your
          operations, or a brand-new product, we build what fits the job.
        </p>
      </div>

      <div class="row g-4">
        <div v-for="track in tracks" :key="track.id" class="col-lg-4">
          <article class="track-card card h-100 border-0" :class="`track-${track.variant}`">
            <div class="card-body p-4 d-flex flex-column">
              <div class="d-flex align-items-center gap-3 mb-4">
                <span class="track-icon" aria-hidden="true">
                  <!-- Websites: browser window icon -->
                  <svg v-if="track.id === 'websites'" viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="M2 9h20M6 6.5h.01M9 6.5h.01" />
                    <path d="M9 14.5l-2 1.5 2 1.5M15 14.5l2 1.5-2 1.5" />
                  </svg>
                  <!-- Web apps: layout/dashboard icon -->
                  <svg v-else-if="track.id === 'smb'" viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                    <rect x="3" y="3" width="18" height="18" rx="2" />
                    <path d="M3 9h18M9 21V9" />
                  </svg>
                  <!-- Founders: rocket icon -->
                  <svg v-else viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
                    <path d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
                    <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
                  </svg>
                </span>
                <div>
                  <span class="track-label fw-bold text-uppercase">{{ track.label }}</span>
                  <span class="d-block small text-secondary">{{ track.audience }}</span>
                </div>
              </div>

              <h3 class="h3 fw-bold mb-3">{{ track.title }}</h3>
              <p class="text-secondary mb-4">{{ track.focus }}</p>

              <h4 class="h6 text-uppercase fw-bold small text-body-tertiary mb-3">What we build</h4>
              <ul class="list-unstyled examples mb-4">
                <li v-for="example in track.examples" :key="example" class="d-flex gap-2 mb-2">
                  <svg class="check flex-shrink-0 mt-1" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
                    <path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                  </svg>
                  <span>{{ example }}</span>
                </li>
              </ul>

              <blockquote class="pitch mb-4">
                {{ track.pitch }}
              </blockquote>

              <div class="mt-auto">
                <a href="#contact" class="btn btn-lg px-4" :class="{ brand: 'btn-brand', ink: 'btn-dark', deep: 'btn-deep' }[track.variant]">
                  {{ track.cta }}
                </a>
              </div>
            </div>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.services {
  background-color: #f6f8f9;
}

.section-intro {
  max-width: 44rem;
}

.eyebrow {
  color: var(--brand);
  letter-spacing: 0.12em;
  font-size: 0.85rem;
}

.track-card {
  --accent: var(--brand);
  --accent-soft: var(--brand-soft);
  border-top: 4px solid var(--accent) !important;
  border-radius: 0.75rem;
  box-shadow: 0 4px 24px rgba(16, 24, 40, 0.06);
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}
.track-ink {
  --accent: var(--ink);
  --accent-soft: #eceef0;
}
.track-deep {
  --accent: #0b5c74;
  --accent-soft: #e5f0f4;
}

.btn-deep {
  background-color: #0b5c74;
  border-color: #0b5c74;
  color: #fff;
}
.btn-deep:hover,
.btn-deep:focus-visible {
  background-color: #084a5e;
  border-color: #084a5e;
  color: #fff;
}

.track-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 32px rgba(16, 24, 40, 0.1);
}

.track-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 52px;
  height: 52px;
  border-radius: 0.75rem;
  background-color: var(--accent-soft);
  color: var(--accent);
}

.track-label {
  color: var(--accent);
  letter-spacing: 0.1em;
  font-size: 0.8rem;
}

.check {
  color: var(--accent);
}

.pitch {
  margin: 0;
  padding: 1rem 1.25rem;
  border-left: 3px solid var(--accent);
  border-radius: 0 0.5rem 0.5rem 0;
  background-color: var(--accent-soft);
  color: var(--ink);
  font-style: italic;
}

@media (prefers-reduced-motion: reduce) {
  .track-card,
  .track-card:hover {
    transition: none;
    transform: none;
  }
}
</style>
