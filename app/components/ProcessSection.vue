<script setup lang="ts">
type Step = { title: string; description: string; icon: string; note?: string }

const steps: Step[] = [
  {
    title: 'Problem Audit & Scope',
    description:
      'Map out the exact workflow bottleneck or product MVP requirements—no unnecessary bloat.',
    icon: 'search'
  },
  {
    title: 'Iterative Build & Feedback',
    description:
      'Ship working milestones rapidly so you can test real features early and refine as we go.',
    icon: 'cycle',
    note: 'We use AI-assisted tooling to move faster. Every line of code is reviewed and tested before it ships.'
  },
  {
    title: 'Launch, Handoff & Evolution',
    description:
      'Deploy to production with clean documentation, full ownership, and room to scale new features.',
    icon: 'launch'
  }
]
</script>

<template>
  <section id="process" class="process py-5">
    <div class="container py-lg-5">
      <div class="text-center mb-5 mx-auto section-intro">
        <p class="eyebrow text-uppercase fw-bold mb-2">Our Process</p>
        <h2 class="fw-bold display-6 mb-3">How We Work Together</h2>
        <p class="text-secondary fs-5 mb-0">
          A simple, three-step approach that keeps you involved, gets working software
          in your hands early, and leaves you fully in control.
        </p>
      </div>

      <ol class="steps row g-4 list-unstyled mb-0">
        <li v-for="(step, i) in steps" :key="step.title" class="col-lg-4">
          <div class="step h-100 text-center px-3 px-xl-4">
            <div class="step-marker mx-auto mb-4">
              <span class="step-icon" aria-hidden="true">
                <!-- Audit: magnifier -->
                <svg v-if="step.icon === 'search'" viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                  <circle cx="11" cy="11" r="7" />
                  <path d="M21 21l-4.35-4.35M8 11h6M11 8v6" />
                </svg>
                <!-- Iterate: cycle arrows -->
                <svg v-else-if="step.icon === 'cycle'" viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M21 12a9 9 0 0 1-15.5 6.2M3 12A9 9 0 0 1 18.5 5.8" />
                  <path d="M18.5 2v3.8h-3.8M5.5 22v-3.8h3.8" />
                </svg>
                <!-- Launch: upload/deploy arrow -->
                <svg v-else viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M12 16V4M7 9l5-5 5 5" />
                  <path d="M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4" />
                </svg>
              </span>
              <span class="step-number fw-bold">{{ i + 1 }}</span>
            </div>

            <p class="step-label text-uppercase fw-bold small mb-2">Step {{ i + 1 }}</p>
            <h3 class="h4 fw-bold mb-3">{{ step.title }}</h3>
            <p class="text-secondary mb-0 mx-auto step-text">{{ step.description }}</p>
            <p v-if="step.note" class="step-note small mx-auto mt-3 mb-0">
              <svg class="me-1" viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true">
                <path d="M12 2l1.9 5.6L19.5 9.5l-5.6 1.9L12 17l-1.9-5.6L4.5 9.5l5.6-1.9zM19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9z" />
              </svg>
              {{ step.note }}
            </p>
          </div>
        </li>
      </ol>
    </div>
  </section>
</template>

<style scoped>
.process {
  background-color: #f6f8f9;
}

.section-intro {
  max-width: 46rem;
}

.eyebrow {
  color: var(--brand);
  letter-spacing: 0.12em;
  font-size: 0.85rem;
}

.steps {
  position: relative;
}

/* Connector line running behind the three markers on large screens */
@media (min-width: 992px) {
  .steps::before {
    content: '';
    position: absolute;
    top: 48px;
    left: calc(100% / 6);
    right: calc(100% / 6);
    border-top: 2px dashed rgba(5, 138, 156, 0.35);
  }
}

.step-marker {
  position: relative;
  width: 96px;
  height: 96px;
  border-radius: 50%;
  background-color: #fff;
  border: 2px solid var(--brand-soft);
  box-shadow: 0 6px 20px rgba(16, 24, 40, 0.08);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1;
}

.step-icon {
  color: var(--brand);
  display: inline-flex;
}

.step-number {
  position: absolute;
  top: -4px;
  right: -4px;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background-color: var(--brand);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.9rem;
  border: 3px solid #f6f8f9;
}

.step-label {
  color: var(--brand);
  letter-spacing: 0.1em;
  font-size: 0.75rem;
}

.step-text {
  max-width: 22rem;
}

.step-note {
  max-width: 22rem;
  padding: 0.6rem 0.9rem;
  border-radius: 0.5rem;
  background-color: var(--brand-soft);
  color: var(--ink);
}
.step-note svg {
  color: var(--brand);
  vertical-align: -2px;
}
</style>
