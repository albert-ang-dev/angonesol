<script setup lang="ts">
/*
 * PLACEHOLDER CASE STUDIES
 * Every project, client and number below is sample content.
 * Replace each entry with a real project (and real, verifiable results)
 * before the site goes live.
 */
type Project = {
  title: string
  industry: string
  track: 'Website' | 'Business App' | 'Founder MVP'
  bottleneck: string
  solution: string
  result: string
  metric: { value: string; label: string }
  stack: string[]
}

const projects: Project[] = [
  {
    title: 'Lead-Generating Business Website',
    industry: 'Landscaping & Outdoor Services',
    track: 'Website',
    bottleneck:
      'An outdated, slow website that looked broken on phones, never showed up in local search, and sent almost no inquiries.',
    solution:
      'A fast, mobile-first website with service-area pages, a project gallery, an online quote request form, and local SEO setup.',
    result:
      'The business now appears for local searches in its service area, and quote requests arrive through the site instead of only by word of mouth.',
    metric: { value: '3×', label: 'more online quote requests' },
    stack: ['Nuxt', 'Headless CMS', 'Google Business Profile']
  },
  {
    title: 'Booking & Dispatch Engine',
    industry: 'Home Services (HVAC)',
    track: 'Business App',
    bottleneck:
      'Jobs were booked over phone and text, then copied onto a whiteboard. Double-bookings and missed appointments were weekly occurrences.',
    solution:
      'An online booking engine with live technician calendars, automated dispatch, and SMS reminders for customers.',
    result:
      'Scheduling moved out of the office whiteboard and into one system the whole team trusts, saving the office manager ~12 hours a week.',
    metric: { value: '70%', label: 'fewer scheduling errors' },
    stack: ['Nuxt', 'Node.js', 'PostgreSQL', 'Twilio']
  },
  {
    title: 'Inventory & Operations Dashboard',
    industry: 'Multi-Location Retail',
    track: 'Business App',
    bottleneck:
      'Each store tracked stock in its own spreadsheet. Nobody had a real-time view, so popular items ran out while others gathered dust.',
    solution:
      'A central inventory dashboard synced with the POS system, with low-stock alerts and transfer requests between locations.',
    result:
      'Owners see stock levels across every location in one place and reorder before shelves go empty.',
    metric: { value: '45%', label: 'reduction in stockouts' },
    stack: ['Vue', 'Laravel', 'MySQL', 'POS API']
  },
  {
    title: 'Automated Quoting Tool',
    industry: 'Custom Fabrication',
    track: 'Business App',
    bottleneck:
      'Quotes were built by hand in a complex Excel workbook that only one estimator understood, taking 2–3 days per request.',
    solution:
      'A web-based quoting tool that applies pricing rules automatically, generates branded PDF quotes, and syncs to the CRM.',
    result:
      'Any team member can now produce an accurate quote in minutes, and leads no longer go cold waiting on pricing.',
    metric: { value: '80%', label: 'faster quote turnaround' },
    stack: ['Nuxt', 'Node.js', 'PostgreSQL', 'HubSpot API']
  },
  {
    title: 'Local Tutoring Marketplace MVP',
    industry: 'EdTech Startup',
    track: 'Founder MVP',
    bottleneck:
      'A non-technical founder had a validated waitlist but no product, no technical co-founder, and a shrinking window to launch.',
    solution:
      'A full-stack marketplace MVP in 8 weeks: tutor profiles, search, booking, and Stripe payments, architected to scale.',
    result:
      'The founder launched to their waitlist on schedule and used early traction data to start investor conversations.',
    metric: { value: '38%', label: 'of waitlist became active users' },
    stack: ['Nuxt', 'Supabase', 'Stripe']
  },
  {
    title: 'Property Maintenance SaaS',
    industry: 'PropTech Startup',
    track: 'Founder MVP',
    bottleneck:
      'Property managers juggled maintenance requests through calls, texts, and sticky notes; the founder needed a product to prove the fix.',
    solution:
      'A multi-tenant SaaS platform for tenants to submit requests, managers to assign vendors, and everyone to track progress.',
    result:
      'Pilot customers resolved requests faster with full visibility, giving the founder proof points for their pre-seed round.',
    metric: { value: '50%', label: 'faster request resolution' },
    stack: ['Vue', 'Node.js', 'PostgreSQL', 'Docker']
  }
]
</script>

<template>
  <section id="showcase" class="showcase py-5">
    <div class="container py-lg-5">
      <div class="text-center mb-5 mx-auto section-intro">
        <p class="eyebrow text-uppercase fw-bold mb-2">Solution Showcase</p>
        <h2 class="fw-bold display-6 mb-3">Real bottlenecks. Measurable results.</h2>
        <p class="text-secondary fs-5 mb-0">
          A look at the problems we've solved, the applications we built, and the impact
          they had on the businesses and founders behind them.
        </p>
      </div>

      <div class="row g-4">
        <div v-for="project in projects" :key="project.title" class="col-md-6 col-lg-4">
          <article class="project-card card h-100 border-0">
            <!-- Metric header -->
            <div
              class="metric-header p-4"
              :class="{ 'Founder MVP': 'is-founder', 'Business App': 'is-business', Website: 'is-website' }[project.track]"
            >
              <div class="d-flex justify-content-between align-items-start gap-2 mb-3">
                <span class="industry small fw-semibold">{{ project.industry }}</span>
                <span class="track-badge badge rounded-pill">{{ project.track }}</span>
              </div>
              <div class="metric-value fw-bold">{{ project.metric.value }}</div>
              <div class="metric-label">{{ project.metric.label }}</div>
            </div>

            <div class="card-body p-4 d-flex flex-column">
              <h3 class="h5 fw-bold mb-4">{{ project.title }}</h3>

              <dl class="story mb-4">
                <div class="story-item">
                  <dt><span class="dot dot-problem"></span>The Bottleneck</dt>
                  <dd>{{ project.bottleneck }}</dd>
                </div>
                <div class="story-item">
                  <dt><span class="dot dot-solution"></span>What We Built</dt>
                  <dd>{{ project.solution }}</dd>
                </div>
                <div class="story-item">
                  <dt><span class="dot dot-result"></span>The Result</dt>
                  <dd>{{ project.result }}</dd>
                </div>
              </dl>


            </div>
          </article>
        </div>
      </div>

      <div class="text-center mt-5">
        <p class="text-secondary mb-3">Need a website that works, or a bottleneck slowing your team down?</p>
        <a href="#contact" class="btn btn-brand btn-lg px-4">Discuss a Project</a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.showcase {
  background-color: #fff;
}

.section-intro {
  max-width: 46rem;
}

.eyebrow {
  color: var(--brand);
  letter-spacing: 0.12em;
  font-size: 0.85rem;
}

.project-card {
  border-radius: 0.75rem;
  overflow: hidden;
  box-shadow: 0 4px 24px rgba(16, 24, 40, 0.07);
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}
.project-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 32px rgba(16, 24, 40, 0.12);
}

.metric-header {
  color: #fff;
}
.metric-header.is-business {
  background: linear-gradient(135deg, var(--brand) 0%, var(--brand-dark) 100%);
}
.metric-header.is-website {
  background: linear-gradient(135deg, #0e7490 0%, #0b5c74 100%);
}
.metric-header.is-founder {
  background: linear-gradient(135deg, #4a505a 0%, var(--ink) 100%);
}

.industry {
  opacity: 0.9;
}

.track-badge {
  background-color: rgba(255, 255, 255, 0.18);
  font-weight: 600;
  white-space: nowrap;
}

.metric-value {
  font-size: 3rem;
  line-height: 1;
}
.metric-label {
  margin-top: 0.35rem;
  font-weight: 500;
  opacity: 0.92;
}

.story {
  margin: 0;
}
.story-item + .story-item {
  margin-top: 1rem;
}
.story dt {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--ink);
  margin-bottom: 0.25rem;
}
.story dd {
  margin: 0;
  color: #6c757d;
  font-size: 0.95rem;
}

.dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  flex-shrink: 0;
}
.dot-problem {
  background-color: #dc6b4a;
}
.dot-solution {
  background-color: var(--brand);
}
.dot-result {
  background-color: #2e9e5b;
}

.stack-chip {
  font-size: 0.78rem;
  font-weight: 600;
  padding: 0.25rem 0.65rem;
  border-radius: 999px;
  background-color: #f1f3f5;
  color: var(--ink);
}

@media (prefers-reduced-motion: reduce) {
  .project-card,
  .project-card:hover {
    transition: none;
    transform: none;
  }
}
</style>
