import { createFileRoute } from '@tanstack/react-router'
import { msg } from '@lingui/core/macro'

import { AboutPreview } from '@/components/portfolio/AboutPreview'
import { ContactCta } from '@/components/portfolio/ContactCta'
import { Experience } from '@/components/portfolio/Experience'
import { FeaturedProjects } from '@/components/portfolio/FeaturedProjects'
import { Hero } from '@/components/portfolio/Hero'
import { TechStack } from '@/components/portfolio/TechStack'
import { pageHead } from '@/lib/seo'

export const Route = createFileRoute('/_public/')({
  head: ({ match }) =>
    pageHead({
      path: '/',
      title: match.context.i18n._(
        msg`Muhammad Hisyam Kamil — Software Engineer`,
      ),
      description: match.context.i18n._(
        msg`Muhammad Hisyam Kamil is a software engineer who builds fast, accessible web products end to end — from the interface down to the infrastructure behind it.`,
      ),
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
