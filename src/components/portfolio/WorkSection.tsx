import { Link } from '@tanstack/react-router'
import { Trans } from '@lingui/react/macro'
import { ArrowUpRight, Code2 } from 'lucide-react'

import { ProjectMedia } from '@/components/portfolio/ProjectMedia'
import { Reveal } from '@/components/portfolio/Reveal'
import { SectionOpener } from '@/components/portfolio/SectionOpener'
import { FEATURED_PROJECTS, PROJECTS, type Project } from '@/lib/profile'
import { cn } from '@/lib/utils'

const PROJECT_COUNT = PROJECTS.length

/** The mono meta line shared by every row: `period · kind`. */
function Meta({ project }: Readonly<{ project: Project }>) {
  return (
    <p className="font-mono text-mono text-muted-foreground">
      <time className="tabular">{project.period}</time> · {project.kind}
    </p>
  )
}

/** The role and how the work was done, e.g. "iOS developer · Team project". */
function Credit({ project }: Readonly<{ project: Project }>) {
  return (
    <p className="text-small text-foreground">
      {project.role}
      <span className="text-muted-foreground"> · {project.context}</span>
    </p>
  )
}

function ProjectLinks({
  project,
  className,
}: Readonly<{ project: Project; className?: string }>) {
  if (!project.links.live && !project.links.code) return null

  return (
    <div
      className={cn(
        'flex flex-wrap items-center gap-x-6 gap-y-2 text-small',
        className,
      )}
    >
      {project.links.live ? (
        <a
          href={project.links.live}
          target="_blank"
          rel="noreferrer noopener"
          className="group inline-flex items-center gap-1.5 text-foreground underline decoration-frame/40 underline-offset-4 hover:decoration-foreground"
        >
          <Trans>Visit the site</Trans>
          <ArrowUpRight
            className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </a>
      ) : null}
      {project.links.code ? (
        <a
          href={project.links.code}
          target="_blank"
          rel="noreferrer noopener"
          className="group inline-flex items-center gap-1.5 text-foreground underline decoration-frame/40 underline-offset-4 hover:decoration-foreground"
        >
          <Code2 className="size-3.5" aria-hidden="true" />
          <Trans>Source code</Trans>
        </a>
      ) : null}
    </div>
  )
}

/**
 * A project with real screenshots: the media on one side (a framed browser capture, a landscape phone or a row of
 * phone screens), the type column on the other, alternating side row to row so the list never settles into a card
 * grid. The type column is the loud half: the meta line, the name at `--text-h2`, the role, the summary, the plain
 * stack and the links.
 */
function MediaRow({
  project,
  flip,
  headingLevel,
}: Readonly<{
  project: Project
  flip: boolean
  headingLevel: 'h2' | 'h3'
}>) {
  const Heading = headingLevel
  if (!project.media) return null

  return (
    <Reveal className="grid gap-8 md:grid-cols-12 md:items-center md:gap-10">
      <div className={cn('md:col-span-7', flip && 'md:order-2 md:col-start-6')}>
        <ProjectMedia media={project.media} />
      </div>

      <div
        className={cn(
          'flex flex-col gap-4 md:col-span-5',
          flip ? 'md:order-1 md:col-start-1 md:row-start-1' : 'md:col-start-8',
        )}
      >
        <Meta project={project} />
        <Heading className="font-display text-h2 leading-[0.98] tracking-[-0.04em] text-foreground">
          {project.name}
        </Heading>
        <Credit project={project} />
        <p className="max-w-[48ch] text-body leading-relaxed text-muted-foreground">
          {project.summary}
        </p>
        <p className="font-mono text-mono leading-relaxed text-muted-foreground">
          {project.stack.join(' · ')}
        </p>
        <ProjectLinks project={project} />
      </div>
    </Reveal>
  )
}

/**
 * A project with no screenshot to show: a catalogue line, deliberately a different animal from the media rows. The
 * year sits in its own left margin (the list is chronological, so the year is the index), the name and summary in the
 * middle, and the role, stack and links run down a right-hand column.
 */
function TextRow({
  project,
  headingLevel,
}: Readonly<{
  project: Project
  headingLevel: 'h2' | 'h3'
}>) {
  const Heading = headingLevel

  return (
    <Reveal className="grid gap-4 border-t border-border py-9 md:grid-cols-[5rem_minmax(0,1fr)_minmax(0,16rem)] md:items-start md:gap-8">
      <span
        aria-hidden="true"
        className="tabular font-display text-h3 leading-none text-muted-foreground"
      >
        {project.year}
      </span>

      <div className="flex flex-col gap-3">
        <Meta project={project} />
        <Heading className="font-display text-h3 leading-[1.02] tracking-[-0.03em] text-foreground">
          {project.name}
        </Heading>
        <p className="max-w-[56ch] text-body leading-relaxed text-muted-foreground">
          {project.summary}
        </p>
      </div>

      <div className="flex flex-col gap-2 text-small text-muted-foreground md:items-end md:text-right">
        <Credit project={project} />
        <p className="font-mono text-mono leading-relaxed">
          {project.stack.join(' · ')}
        </p>
        <ProjectLinks project={project} className="md:justify-end" />
      </div>
    </Reveal>
  )
}

/**
 * The work rows shared by the home page's selection and `/projects`. A project with screenshots leads as a media row
 * (alternating side); one without falls back to the typographic row. Never a card grid. `headingLevel` keeps the
 * outline honest: `h3` under a section `h2` on the home page, `h2` under the page `h1`.
 */
export function WorkRows({
  projects,
  headingLevel = 'h3',
}: Readonly<{
  projects: readonly Project[]
  headingLevel?: 'h2' | 'h3'
}>) {
  let mediaIndex = 0

  return (
    <div className="flex flex-col gap-16 md:gap-24">
      {projects.map((project) => {
        if (!project.media) {
          return (
            <TextRow
              key={project.slug}
              project={project}
              headingLevel={headingLevel}
            />
          )
        }
        const flip = mediaIndex % 2 === 1
        mediaIndex += 1
        return (
          <MediaRow
            key={project.slug}
            project={project}
            flip={flip}
            headingLevel={headingLevel}
          />
        )
      })}
    </div>
  )
}

/**
 * The home page's work section: the selection from the content model, then the way through to every project. Rows
 * come from the content model; only the chrome is translated.
 */
export function WorkSection() {
  return (
    <section id="work" className="tone-paper">
      <div className="mx-auto flex max-w-6xl flex-col gap-14 px-5 py-16 md:gap-20 md:py-24">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
          <SectionOpener
            title={<Trans>Selected work</Trans>}
            description={
              <Trans>
                Shipped products, team builds at the Academy and client work,
                with the part I played in each.
              </Trans>
            }
          />
          <Link
            to="/projects"
            className="group inline-flex items-center gap-1 text-small text-muted-foreground hover:text-foreground"
          >
            <Trans>All {PROJECT_COUNT} projects</Trans>
            <ArrowUpRight
              className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>

        <WorkRows projects={FEATURED_PROJECTS} headingLevel="h3" />

        <div className="flex justify-center">
          <Link
            to="/projects"
            className="group inline-flex items-center gap-3 rounded-full border border-frame px-6 py-3 text-body text-foreground transition-colors hover:bg-foreground hover:text-background"
          >
            <Trans>See every project</Trans>
            <ArrowUpRight
              className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </section>
  )
}
