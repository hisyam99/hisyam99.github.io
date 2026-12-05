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
import garamondItalicUrl from '@/assets/fonts/eb-garamond-italic-400.woff2?url'
import { pageHead } from '@/lib/seo'

export const Route = createFileRoute('/_public/')({
  head: ({ match }) => {
    const head = pageHead({
      path: '/',
      title: match.context.i18n._(
        msg`Muhammad Hisyam Kamil — Software Engineer`,
      ),
      description: match.context.i18n._(
        msg`Muhammad Hisyam Kamil, software engineer: HRIS and government-service web products, native iOS apps from the Apple Developer Academy, and their deployments.`,
      ),
    })
    // The home hero sets its scope line in EB Garamond Italic, so this page also preloads that face.
    return {
      ...head,
      links: [
        ...head.links,
        {
          rel: 'preload',
          as: 'font',
          type: 'font/woff2',
          href: garamondItalicUrl,
          crossOrigin: 'anonymous',
        },
      ],
    }
  },
  component: HomePage,
})

function HomePage() {
  return (
    <>
      <Hero />
      <WorkSection />
      <Statement />
      <StackSection />
      <ExperienceSection compact />
      <AboutPreview />
      <LatestPaper />
      <ContactCta />
    </>
  )
}
