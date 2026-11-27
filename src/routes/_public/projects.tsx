import { createFileRoute } from '@tanstack/react-router'
import { msg } from '@lingui/core/macro'
import { Trans } from '@lingui/react/macro'

import { PlotterGrid } from '@/components/portfolio/PlotterGrid'
import { SectionOpener } from '@/components/portfolio/SectionOpener'
import { StatementHeading } from '@/components/portfolio/StatementHeading'
import { MoreWork, WorkRows } from '@/components/portfolio/WorkSection'
import { PROJECTS } from '@/lib/profile'
import { pageHead } from '@/lib/seo'

export const Route = createFileRoute('/_public/projects')({
  head: ({ match }) =>
    pageHead({
      path: '/projects',
      title: match.context.i18n._(msg`Projects — Muhammad Hisyam Kamil`),
      description: match.context.i18n._(
        msg`Selected work from Muhammad Hisyam Kamil: the problem each project answers, the role taken and the stack behind it, across web, mobile and iOS.`,
      ),
      projects: PROJECTS,
    }),
  component: ProjectsPage,
})

const FEATURED = PROJECTS.filter((project) => project.featured)
const MORE = PROJECTS.filter((project) => !project.featured)

/**
 * Every project from the content model. The page opens on the mixed-font statement rather than a plain title — the
 * same sans-serif/italic/mono specimen as the home hero and the other secondary pages — then the featured work leads
 * as the same editorial rows as the home page's selection (a real screenshot where one exists) and the rest follow as
 * a deliberately secondary "More work" list. The page owns the single `<h1>`; the rows and the list names stay below it.
 */
export function ProjectsPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-frame">
        <PlotterGrid />
        <div className="relative mx-auto flex max-w-6xl flex-col gap-6 px-5 py-16 md:py-24">
          <StatementHeading
            className="max-w-[24ch]"
            lead={<Trans>Selected work</Trans>}
            aside={<Trans>as case studies</Trans>}
            meta={<Trans>web · mobile · iOS</Trans>}
          />
          <p className="max-w-[54ch] text-lead leading-relaxed text-muted-foreground">
            <Trans>
              The problem each project answers, the role I took and the stack
              behind it.
            </Trans>
          </p>
        </div>
      </section>

      <section className="border-b border-border">
        <div className="mx-auto max-w-6xl px-5 py-12 md:py-16">
          <WorkRows projects={FEATURED} headingLevel="h2" />
        </div>
      </section>

      <section>
        <div className="mx-auto flex max-w-6xl flex-col gap-10 px-5 py-16 md:py-24">
          <SectionOpener
            title={<Trans>More work</Trans>}
            description={
              <Trans>
                Smaller builds, experiments and internal tools from the same
                catalogue.
              </Trans>
            }
          />
          <MoreWork projects={MORE} headingLevel="h3" />
        </div>
      </section>
    </>
  )
}
