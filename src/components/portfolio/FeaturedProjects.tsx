import { Link } from '@tanstack/react-router'
import { Trans } from '@lingui/react/macro'
import { ArrowUpRight, Code2 } from 'lucide-react'

import { SectionHeading } from '@/components/portfolio/SectionHeading'
import { PROJECTS } from '@/lib/profile'

/** The first three projects are the home page's selection; `/projects` carries the rest. */
const FEATURED = PROJECTS.slice(0, 3)

/**
 * A short, editorial selection of work. Each card links only to the destinations the project actually has, so no
 * dead "Live" or "Code" affordance is ever rendered.
 */
export function FeaturedProjects() {
  return (
    <section className="border-b border-border">
      <div className="mx-auto flex max-w-5xl flex-col gap-10 px-5 py-16 md:py-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading
            eyebrow={<Trans>Selected work</Trans>}
            title={<Trans>Featured projects</Trans>}
            description={
              <Trans>A few things I have designed, built and shipped.</Trans>
            }
          />
          <Link
            to="/projects"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <Trans>All projects</Trans> <span aria-hidden="true">→</span>
          </Link>
        </div>

        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {FEATURED.map((project) => (
            <li key={project.slug}>
              <article className="flex h-full flex-col gap-4 rounded-lg border border-frame bg-card p-6">
                <div className="flex flex-col gap-1.5">
                  <h3 className="font-display text-xl text-foreground">
                    {project.name}
                  </h3>
                  <p className="font-mono text-[11px] tracking-[0.15em] text-muted-foreground uppercase">
                    {project.role}
                  </p>
                </div>

                <p className="flex-1 text-sm leading-relaxed text-muted-foreground">
                  {project.summary}
                </p>

                <ul className="flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-sm border border-border px-2 py-0.5 font-mono text-xs text-muted-foreground"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap items-center gap-4 text-sm">
                  {project.links.live ? (
                    <a
                      href={project.links.live}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-1.5 text-foreground transition-colors hover:text-muted-foreground"
                    >
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                      <Trans>Live</Trans>
                    </a>
                  ) : null}
                  {project.links.code ? (
                    <a
                      href={project.links.code}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-1.5 text-foreground transition-colors hover:text-muted-foreground"
                    >
                      <Code2 className="size-4" aria-hidden="true" />
                      <Trans>Code</Trans>
                    </a>
                  ) : null}
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
