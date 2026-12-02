<script setup lang="ts">
const pillars = [
  {
    title: 'Practical problem-solving',
    text: 'We start from the real workflow or the real user problem, then build only what moves the needle.'
  },
  {
    title: 'Forward-looking product creation',
    text: 'Clean, modern architecture that is ready to grow with new features, new users, and new ideas.'
  },
  {
    title: 'Direct, independent partnership',
    text: 'You work directly with the engineer building your software. No account managers, no hand-offs, no agency bloat.'
  },
  {
    title: 'Yours to own',
    text: 'Your code, your data, your product. Every project ships with documentation and full ownership.'
  }
]
</script>

<template>
  <section id="about" class="about py-5">
    <div class="container py-lg-5">
      <div class="row g-5 align-items-center">
        <div class="col-lg-6">
          <p class="eyebrow text-uppercase fw-bold mb-2">About ANGONESOL</p>
          <h2 class="fw-bold display-6 mb-4">
            An independent studio where business sense meets product vision.
          </h2>
          <p class="fs-5 text-body mb-4">
            ANGONESOL LLC is an independent software engineering studio built to bridge
            two worlds: practical business problem-solving and forward-looking product
            creation.
          </p>
          <p class="text-secondary mb-4">
            For growing businesses, that means a website that earns customers' trust and
            brings in leads, and untangling the spreadsheets, disconnected tools, and manual
            workflows that quietly drain your team's time with software built around how
            you actually operate.
          </p>
          <p class="text-secondary mb-0">
            For founders, it means a hands-on engineering partner who helps you validate,
            architect, and ship your idea, with an eye on what real users will adopt. Two
            kinds of clients, one commitment: software that solves the problem in front of
            you and is ready for what comes next.
          </p>
        </div>

        <div class="col-lg-6">
          <div class="row g-3">
            <div v-for="pillar in pillars" :key="pillar.title" class="col-sm-6">
              <div class="pillar h-100 p-4">
                <span class="pillar-mark mb-3" aria-hidden="true"></span>
                <h3 class="h6 fw-bold mb-2">{{ pillar.title }}</h3>
                <p class="small text-secondary mb-0">{{ pillar.text }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.about {
  background-color: #fff;
}

.eyebrow {
  color: var(--brand);
  letter-spacing: 0.12em;
  font-size: 0.85rem;
}

.pillar {
  border-radius: 0.75rem;
  background-color: #f6f8f9;
  border: 1px solid #eceef0;
}

.pillar-mark {
  display: block;
  width: 36px;
  height: 4px;
  border-radius: 2px;
  background-color: var(--brand);
}
.col-sm-6:nth-child(even) .pillar-mark {
  background-color: var(--ink);
}
</style>
