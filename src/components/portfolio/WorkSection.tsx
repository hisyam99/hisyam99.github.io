import { Link } from '@tanstack/react-router'
import { Trans } from '@lingui/react/macro'
import { ArrowUpRight, Code2 } from 'lucide-react'

import { PlotterGrid } from '@/components/portfolio/PlotterGrid'
import { Reveal } from '@/components/portfolio/Reveal'
import { SectionOpener } from '@/components/portfolio/SectionOpener'
import { PROJECTS, type Project } from '@/lib/profile'
import { cn } from '@/lib/utils'

/** The projects the home page and the top of `/projects` lead with. */
export const FEATURED_PROJECTS = PROJECTS.filter((project) => project.featured)

/**
 * Intrinsic pixel dimensions of the real screenshots, keyed by slug. Two candidates ship per image
 * (`-800` / `-1600`), so the markup states the largest as the intrinsic size and the browser keeps the right
 * aspect ratio before the file loads. Kept here rather than in the content model, which carries only the paths.
 */
const IMAGE_DIMENSIONS: Record<string, { width: number; height: number }> = {
  'aduan-boyolali': { width: 1600, height: 1000 },
  'ilab-admin': { width: 1600, height: 1000 },
  'neomi-homestay': { width: 1600, height: 1000 },
  sidifa: { width: 1600, height: 863 },
}

function imageDimensions(project: Project) {
  return project.slug in IMAGE_DIMENSIONS
    ? IMAGE_DIMENSIONS[project.slug]
    : { width: 1600, height: 900 }
}

/** The mono meta line shared by every row: `year · kind`. */
function Meta({ project }: Readonly<{ project: Project }>) {
  return (
    <p className="font-mono text-mono text-muted-foreground">
      {project.year} · {project.kind}
    </p>
  )
}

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
 * A project with a real screenshot: the image framed with registration marks on one side, the type column on the
 * other, alternating side row to row so the list never settles into a card grid. The type column is the loud half:
 * the mono meta line, the name at `--text-h2`, the one-line summary, the plain stack and the links.
 */
function ImageRow({
  project,
  flip,
  headingLevel,
}: Readonly<{
  project: Project
  flip: boolean
  headingLevel: 'h2' | 'h3'
}>) {
  const Heading = headingLevel
  const { width, height } = imageDimensions(project)

  return (
    <Reveal className="grid gap-8 md:grid-cols-12 md:items-center md:gap-10">
      <figure
        className={cn(
          'work-figure reg-marks border border-frame bg-card md:col-span-7',
          flip && 'md:order-2 md:col-start-6',
        )}
      >
        <span className="reg-marks-inner">
          <span className="work-media">
            <img
              src={project.image}
              srcSet={
                project.imageSmall
                  ? `${project.imageSmall} 800w, ${project.image} 1600w`
                  : undefined
              }
              sizes="(min-width: 768px) 56vw, 92vw"
              width={width}
              height={height}
              alt={project.imageAlt ?? project.name}
              loading="lazy"
              className="work-media__img"
            />
          </span>
        </span>
      </figure>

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
 * A project without a screenshot: a numbered catalogue line, deliberately a different animal from the image rows.
 * The index figure sits in its own left margin, the name and summary in the middle, and the role, stack and links
 * run down a right-hand column.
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
        <Meta project={project} />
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
 * The editorial work rows shared by the home page's selection and the top of `/projects`. A project with a real
 * screenshot leads as an image row (alternating side); one without falls back to the numbered typographic row. Never
 * a card grid. `headingLevel` keeps the outline honest: `h3` under a section `h2` on the home page, `h2` under the
 * page `h1`.
 */
export function WorkRows({
  projects,
  headingLevel = 'h3',
}: Readonly<{
  projects: readonly Project[]
  headingLevel?: 'h2' | 'h3'
}>) {
  return (
    <div className="flex flex-col gap-16 md:gap-20">
      {projects.map((project, index) =>
        project.image ? (
          <ImageRow
            key={project.slug}
            project={project}
            flip={index % 2 === 1}
            headingLevel={headingLevel}
          />
        ) : (
          <div key={project.slug} className="border-t border-border">
            <ProjectRow
              project={project}
              number={index + 1}
              headingLevel={headingLevel}
            />
          </div>
        ),
      )}
    </div>
  )
}

/**
 * The rest of the catalogue, deliberately secondary to the image rows: a compact hairline list of
 * `year · kind · name`, with a live or code link where one exists. Names stay `<h3>` under the section's `<h2>`.
 */
export function MoreWork({
  projects,
  headingLevel = 'h3',
}: Readonly<{
  projects: readonly Project[]
  headingLevel?: 'h2' | 'h3'
}>) {
  const Heading = headingLevel

  return (
    <ul className="flex flex-col">
      {projects.map((project) => (
        <li key={project.slug} className="border-t border-border">
          <div className="flex flex-col gap-2 py-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-4">
              <p className="shrink-0 font-mono text-mono text-muted-foreground">
                {project.year} · {project.kind}
              </p>
              <Heading className="font-display text-h3 leading-[1.02] tracking-[-0.03em] text-foreground">
                {project.name}
              </Heading>
            </div>
            <ProjectLinks project={project} className="sm:justify-end" />
          </div>
        </li>
      ))}
    </ul>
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
              <Trans>Selected projects and the part I played in each.</Trans>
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

        <WorkRows projects={FEATURED_PROJECTS} headingLevel="h3" />
      </div>
    </section>
  )
}
