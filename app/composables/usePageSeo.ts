/**
 * Sets the title, description, canonical URL and social-share tags for a page.
 * Site-wide defaults (language, site name, share image) live in nuxt.config.ts.
 */
export function usePageSeo(options: { title: string; description: string; path: string }) {
  const { siteUrl } = useRuntimeConfig().public
  const url = new URL(options.path, siteUrl).href

  useSeoMeta({
    title: options.title,
    description: options.description,
    ogTitle: options.title,
    ogDescription: options.description,
    ogUrl: url,
    twitterTitle: options.title,
    twitterDescription: options.description
  })

  useHead({ link: [{ rel: 'canonical', href: url }] })
}
