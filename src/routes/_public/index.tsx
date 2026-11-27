import { createFileRoute } from '@tanstack/react-router'

import { AboutPreview } from '@/components/portfolio/AboutPreview'
import { ContactCta } from '@/components/portfolio/ContactCta'
import { Experience } from '@/components/portfolio/Experience'
import { FeaturedProjects } from '@/components/portfolio/FeaturedProjects'
import { Hero } from '@/components/portfolio/Hero'
import { TechStack } from '@/components/portfolio/TechStack'
import { SITE_URL } from '@/lib/site'

export const Route = createFileRoute('/_public/')({
  // Placeholder per-page canonical. Deliberately not on the root route: every page states its own canonical, and
  // Task 7 replaces this with pageHead().
  head: () => ({
    links: [{ rel: 'canonical', href: `${SITE_URL}/` }],
  }),
  component: HomePage,
})

export function HomePage() {
  return (
    <>
      <Hero />
      <TechStack />
      <FeaturedProjects />
      <Experience />
      <AboutPreview />
      <ContactCta />
    </>
  )
}
