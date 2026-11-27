import { createFileRoute } from '@tanstack/react-router'
import { msg } from '@lingui/core/macro'
import { Trans } from '@lingui/react/macro'

import { PlotterGrid } from '@/components/portfolio/PlotterGrid'
import { SectionOpener } from '@/components/portfolio/SectionOpener'
import { WorkRows } from '@/components/portfolio/WorkSection'
import { PROJECTS } from '@/lib/profile'
import { pageHead } from '@/lib/seo'

export const Route = createFileRoute('/_public/projects')({
  head: ({ match }) =>
    pageHead({
      path: '/projects',
      title: match.context.i18n._(msg`Projects — Muhammad Hisyam Kamil`),
      description: match.context.i18n._(
        msg`Selected work from Muhammad Hisyam Kamil: the problem each project answers, the role taken, the stack behind it and where to see the live or source result.`,
      ),
      projects: PROJECTS,
    }),
  component: ProjectsPage,
})

/**
 * Every project from the content model, using the same editorial rows as the home page's selection so the two share
 * one presentation. The flagship leads with its real screenshot; the rest are typographic. The page owns the single
 * `<h1>`; each project title stays an `<h2>`.
 */
export function ProjectsPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-frame">
        <PlotterGrid />
        <div className="relative mx-auto max-w-6xl px-5 py-16 md:py-24">
          <SectionOpener
            as="h1"
            title={<Trans>Projects</Trans>}
            description={
              <Trans>
                Each project as a case study: the problem it answers, the role I
                took, the stack behind it and where to see the result.
              </Trans>
            }
          />
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-6xl px-5 py-12 md:py-16">
          <WorkRows projects={PROJECTS} headingLevel="h2" />
        </div>
      </section>
    </>
  )
}
