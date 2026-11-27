import { createFileRoute } from '@tanstack/react-router'
import { msg } from '@lingui/core/macro'

import { AboutPreview } from '@/components/portfolio/AboutPreview'
import { ContactCta } from '@/components/portfolio/ContactCta'
import { ExperienceSection } from '@/components/portfolio/ExperienceSection'
import { Hero } from '@/components/portfolio/Hero'
import { LatestPaper } from '@/components/portfolio/LatestPaper'
import { StackSection } from '@/components/portfolio/StackSection'
import { Statement } from '@/components/portfolio/Statement'
import { WorkSection } from '@/components/portfolio/WorkSection'
import { pageHead } from '@/lib/seo'

export const Route = createFileRoute('/_public/')({
  head: ({ match }) =>
    pageHead({
      path: '/',
      title: match.context.i18n._(
        msg`Muhammad Hisyam Kamil — Software Engineer`,
      ),
      description: match.context.i18n._(
        msg`Muhammad Hisyam Kamil is a software engineer who designs and builds software end to end — web, mobile, iOS and AI — and cares how it holds up under real traffic.`,
      ),
    }),
  component: HomePage,
})

export function HomePage() {
  return (
    <>
      <Hero />
      <WorkSection />
      <Statement />
      <StackSection />
      <ExperienceSection limit={3} />
      <AboutPreview />
      <LatestPaper />
      <ContactCta />
    </>
  )
}
