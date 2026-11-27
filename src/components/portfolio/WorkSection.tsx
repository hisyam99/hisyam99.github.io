import { Link } from '@tanstack/react-router'
import { Trans } from '@lingui/react/macro'
import { ArrowUpRight, Code2 } from 'lucide-react'

import { PlotterGrid } from '@/components/portfolio/PlotterGrid'
import { Reveal } from '@/components/portfolio/Reveal'
import { SectionOpener } from '@/components/portfolio/SectionOpener'
import { PROJECTS, type Project } from '@/lib/profile'
import { cn } from '@/lib/utils'

/** The home page's selection: Reparin plus the two projects after it. */
const FEATURED = PROJECTS.slice(0, 3)

function ProjectLinks({
  project,
  className,
}: Readonly<{ project: Project; className?: string }>) {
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
          className="group inline-flex items-center gap-1.5 text-foreground hover:text-muted-foreground"
        >
          <Trans>Live</Trans>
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
          className="group inline-flex items-center gap-1.5 text-foreground hover:text-muted-foreground"
        >
          <Code2 className="size-3.5" aria-hidden="true" />
          <Trans>Code</Trans>
        </a>
      ) : null}
    </div>
  )
}

/**
 * The flagship row: the one project with a real screenshot, wired left on desktop and stacked on mobile, inside a
 * registration-marked frame. The type column is the loud half — a big index figure over the role, then the name at
 * `--text-h2`, the heaviest heading on the page below the h1.
 */
function FlagshipRow({
  project,
  headingLevel,
}: Readonly<{ project: Project; headingLevel: 'h2' | 'h3' }>) {
  const Heading = headingLevel
  return (
    <Reveal className="grid gap-8 md:grid-cols-12 md:items-center md:gap-10">
      {project.image ? (
        <figure className="reg-marks border border-frame bg-card md:col-span-7">
          <span className="reg-marks-inner">
            <img
              src={project.image}
              srcSet={
                project.imageSmall
                  ? `${project.imageSmall} 800w, ${project.image} 1600w`
                  : undefined
              }
              sizes="(min-width: 768px) 55vw, 92vw"
              width={1600}
              height={900}
              alt={project.imageAlt ?? project.name}
              loading="lazy"
              className="block h-auto w-full"
            />
          </span>
        </figure>
      ) : null}

      <div className="flex flex-col gap-4 md:col-span-5">
        <div className="flex items-baseline gap-3">
          <span
            aria-hidden="true"
            className="font-display text-h3 leading-none tabular-nums text-muted-foreground"
          >
            01
          </span>
          <p className="text-small text-muted-foreground">{project.role}</p>
        </div>
        <Heading className="font-display text-h2 leading-[0.98] tracking-[-0.04em] text-foreground">
          {project.name}
        </Heading>
        <p className="max-w-[46ch] text-body leading-relaxed text-muted-foreground">
          {project.summary}
        </p>
        <p className="text-small text-muted-foreground">
          {project.stack.join(' · ')}
        </p>
        <ProjectLinks project={project} />
      </div>
    </Reveal>
  )
}

/**
 * A typographic row — deliberately a different animal from the flagship. No image: a numbered catalogue line, with the
 * index figure in its own left margin, the name and summary in the middle and the role, stack and links running down a
 * right-hand column. It reads as an index, not as the flagship row with the picture removed.
 */
function ProjectRow({
  project,
  number,
  headingLevel,
}: Readonly<{
  project: Project
  number: number
  headingLevel: 'h2' | 'h3'
}>) {
  const Heading = headingLevel
  const primary = project.links.live ?? project.links.code

  return (
    <Reveal className="grid gap-4 py-9 md:grid-cols-[3.5rem_minmax(0,1fr)_minmax(0,15rem)] md:items-start md:gap-8">
      <span
        aria-hidden="true"
        className="font-display text-h3 leading-none tabular-nums text-muted-foreground"
      >
        {String(number).padStart(2, '0')}
      </span>

      <div className="flex flex-col gap-3">
        <Heading className="font-display text-h3 leading-[1.02] tracking-[-0.03em] text-foreground">
          {primary ? (
            <a
              href={primary}
              target="_blank"
              rel="noreferrer noopener"
              className="decoration-1 underline-offset-4 hover:underline"
            >
              {project.name}
            </a>
          ) : (
            project.name
          )}
        </Heading>
        <p className="max-w-[52ch] text-body leading-relaxed text-muted-foreground">
          {project.summary}
        </p>
      </div>

      <div className="flex flex-col gap-2 text-small text-muted-foreground md:items-end md:text-right">
        <p>{project.role}</p>
        <p>{project.stack.join(' · ')}</p>
        <ProjectLinks project={project} className="md:justify-end" />
      </div>
    </Reveal>
  )
}

/**
 * The editorial work rows shared by the home page's selection and the full `/projects` list. The first project with a
 * real screenshot leads as the flagship row; the rest are numbered typographic rows separated by a hairline, never a
 * card grid. `headingLevel` keeps the outline honest: `h3` under a section `h2` on the home page, `h2` under the page
 * `h1`.
 */
export function WorkRows({
  projects,
  flagshipIndex = 0,
  headingLevel = 'h3',
}: Readonly<{
  projects: readonly Project[]
  flagshipIndex?: number
  headingLevel?: 'h2' | 'h3'
}>) {
  const flagship = projects[flagshipIndex]
  const rest = projects
    .map((project, index) => ({ project, number: index + 1 }))
    .filter((_, index) => index !== flagshipIndex)

  return (
    <>
      {flagship ? (
        <FlagshipRow project={flagship} headingLevel={headingLevel} />
      ) : null}
      <ul className="mt-14 flex flex-col">
        {rest.map(({ project, number }) => (
          <li key={project.slug} className="border-t border-border">
            <ProjectRow
              project={project}
              number={number}
              headingLevel={headingLevel}
            />
          </li>
        ))}
      </ul>
    </>
  )
}

/**
 * The work section. It is the one section that carries the lowercase mono label — and it is also the place the
 * design says "work", not "featured projects". Rows come from the content model; only the chrome is translated.
 */
export function WorkSection() {
  return (
    <section className="relative overflow-hidden border-b border-border">
      <PlotterGrid />
      <div className="relative mx-auto flex max-w-6xl flex-col gap-12 px-5 py-16 md:py-24">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
          <SectionOpener
            label={<Trans>work</Trans>}
            title={<Trans>Selected work</Trans>}
            description={
              <Trans>A few things I have designed, built and shipped.</Trans>
            }
          />
          <Link
            to="/projects"
            className="group inline-flex items-center gap-1 text-small text-muted-foreground hover:text-foreground"
          >
            <Trans>All projects</Trans>
            <ArrowUpRight
              className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>

        <WorkRows projects={FEATURED} />
      </div>
    </section>
  )
}
