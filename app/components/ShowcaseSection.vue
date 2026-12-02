<script setup lang="ts">
import {
  studioProjects,
  clientProjects,
  type ShowcaseProject,
  type ShowcaseTrack
} from '~/data/showcase'

type Group = {
  id: string
  title: string
  intro: string
  labels: { problem: string; solution: string; result: string }
  projects: ShowcaseProject[]
}

const trackClass: Record<ShowcaseTrack, string> = {
  'Studio Product': 'is-studio',
  Website: 'is-website',
  'Business App': 'is-business',
  'Founder MVP': 'is-founder'
}

const allGroups: Group[] = [
  {
    id: 'studio',
    title: 'In Studio Projects',
    intro: 'Products we design, build, and run ourselves, born from problems we see small businesses face every day.',
    labels: { problem: 'The Problem', solution: "What We're Building", result: 'Where It Stands' },
    projects: studioProjects
  },
  {
    id: 'client',
    title: 'Client Projects',
    intro: 'Websites, web apps, and MVPs built for businesses and founders, and the impact they had.',
    labels: { problem: 'The Bottleneck', solution: 'What We Built', result: 'The Result' },
    projects: clientProjects
  }
]

const groups = allGroups.filter((group) => group.projects.length > 0)
</script>

<template>
  <section v-if="groups.length" id="showcase" class="showcase py-5">
    <div class="container py-lg-5">
      <div class="text-center mb-5 mx-auto section-intro">
        <p class="eyebrow text-uppercase fw-bold mb-2">Solution Showcase</p>
        <h2 class="fw-bold display-6 mb-3">Real problems. Real work.</h2>
        <p class="text-secondary fs-5 mb-0">
          A look at the products we're building in our own studio, and the problems we've
          solved for the businesses and founders we work with.
        </p>
      </div>

      <div
        v-for="group in groups"
        :key="group.id"
        :id="`showcase-${group.id}`"
        class="showcase-group"
        :aria-labelledby="`showcase-${group.id}-title`"
        role="region"
      >
        <div class="group-head d-flex flex-column flex-md-row align-items-md-end justify-content-between gap-2 mb-4">
          <div>
            <h3 :id="`showcase-${group.id}-title`" class="h3 fw-bold mb-1">{{ group.title }}</h3>
            <p class="text-secondary mb-0">{{ group.intro }}</p>
          </div>
          <span class="group-count small fw-semibold text-nowrap">
            {{ group.projects.length }} {{ group.projects.length === 1 ? 'project' : 'projects' }}
          </span>
        </div>

        <div class="row g-4">
          <div v-for="project in group.projects" :key="project.title" class="col-md-6 col-lg-4">
            <article class="project-card card h-100 border-0">
              <!-- Metric header -->
              <div
                class="metric-header p-4"
                :class="trackClass[project.track]"
              >
                <div class="d-flex justify-content-between align-items-start gap-2 mb-3">
                  <span class="industry small fw-semibold">{{ project.industry }}</span>
                  <span class="track-badge badge rounded-pill">{{ project.track }}</span>
                </div>
                <div class="metric-value fw-bold">{{ project.metric.value }}</div>
                <div class="metric-label">{{ project.metric.label }}</div>
              </div>

              <div class="card-body p-4 d-flex flex-column">
                <h4 class="h5 fw-bold mb-4">{{ project.title }}</h4>

                <dl class="story mb-4">
                  <div class="story-item">
                    <dt><span class="dot dot-problem"></span>{{ group.labels.problem }}</dt>
                    <dd>{{ project.bottleneck }}</dd>
                  </div>
                  <div class="story-item">
                    <dt><span class="dot dot-solution"></span>{{ group.labels.solution }}</dt>
                    <dd>{{ project.solution }}</dd>
                  </div>
                  <div class="story-item">
                    <dt><span class="dot dot-result"></span>{{ group.labels.result }}</dt>
                    <dd>{{ project.result }}</dd>
                  </div>
                </dl>
              </div>
            </article>
          </div>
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
.showcase-group + .showcase-group {
  margin-top: 4.5rem;
}

.group-head {
  padding-bottom: 1rem;
  border-bottom: 1px solid #eceef0;
}

.group-count {
  color: var(--brand);
  padding: 0.3rem 0.8rem;
  border-radius: 999px;
  background-color: var(--brand-soft);
}

.metric-header.is-studio {
  background: linear-gradient(135deg, #2b8a6e 0%, #1f6b55 100%);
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
