import { createFileRoute } from '@tanstack/react-router'
import { msg } from '@lingui/core/macro'
import { Trans } from '@lingui/react/macro'

import { GridDissolve, PlotterGrid } from '@/components/portfolio/PlotterGrid'
import { StatementHeading } from '@/components/portfolio/StatementHeading'
import { WorkRows } from '@/components/portfolio/WorkSection'
import { PROJECTS } from '@/lib/profile'
import { pageHead } from '@/lib/seo'

export const Route = createFileRoute('/_public/projects')({
  head: ({ match }) =>
    pageHead({
      path: '/projects',
      title: match.context.i18n._(msg`Projects — Muhammad Hisyam Kamil`),
      description: match.context.i18n._(
        msg`Every project by Muhammad Hisyam Kamil — iOS apps, web platforms, games and AI builds — with the role taken, the stack and real screenshots.`,
      ),
      projects: PROJECTS,
    }),
  component: ProjectsPage,
})

const PROJECT_COUNT = PROJECTS.length

/**
 * Every project from the content model, most recent first. The page opens on the mixed-font statement rather than a
 * plain title — the same sans-serif/italic/mono specimen as the home hero and the other secondary pages — then every
 * project follows as the same rows as the home page's selection: real screenshots where they exist, a typographic row
 * where they do not. The page owns the single `<h1>`; the project names stay below it as `<h2>`s.
 */
export function ProjectsPage() {
  return (
    <>
      <section className="relative overflow-hidden">
        <PlotterGrid />
        <GridDissolve />
        <div className="relative mx-auto flex max-w-6xl flex-col gap-6 px-5 pt-16 pb-24 md:pt-24 md:pb-32">
          <StatementHeading
            className="max-w-[24ch]"
            lead={<Trans>{PROJECT_COUNT} projects</Trans>}
            aside={<Trans>most recent first</Trans>}
            meta={<Trans>web · iOS · mobile · games</Trans>}
          />
          <p className="max-w-[54ch] text-lead leading-relaxed text-muted-foreground">
            <Trans>
              What each one is, the part I played, and the stack behind it —
              with screenshots of the real thing wherever I have them.
            </Trans>
          </p>
        </div>
      </section>

      <section className="tone-paper">
        <div className="mx-auto max-w-6xl px-5 pt-4 pb-16 md:pb-24">
          <WorkRows projects={PROJECTS} headingLevel="h2" />
        </div>
      </section>
    </>
  )
}
