/*
 * SHOWCASE PROJECTS
 * Only add real projects here, with results you can back up if a visitor asks.
 * The Showcase section, and its links in the navbar and footer, stay hidden
 * until at least one project is listed.
 *
 * Example entry:
 *   {
 *     title: 'Website for a local landscaping company',
 *     industry: 'Landscaping & Outdoor Services',
 *     track: 'Website',
 *     bottleneck: 'What wasn't working before.',
 *     solution: 'What you built.',
 *     result: 'What changed afterwards (only claims you can verify).',
 *     metric: { value: '2 weeks', label: 'from kickoff to launch' },
 *     stack: ['Nuxt']
 *   }
 * For a studio project, `metric.value` can be its status, e.g. 'Beta' or 'Live'.
 */
export type ShowcaseTrack = 'Studio Product' | 'Website' | 'Business App' | 'Founder MVP'

export type ShowcaseProject = {
  title: string
  industry: string
  track: ShowcaseTrack
  bottleneck: string
  solution: string
  result: string
  metric: { value: string; label: string }
  stack: string[]
}

/* Products ANGONESOL designs, builds and runs itself. */
export const studioProjects: ShowcaseProject[] = []

/* Work delivered for client businesses and founders. */
export const clientProjects: ShowcaseProject[] = []

export const hasShowcase = studioProjects.length + clientProjects.length > 0
