import { createFileRoute } from '@tanstack/react-router'
import { Trans } from '@lingui/react/macro'
import { ArrowUpRight, Code2 } from 'lucide-react'

import { SectionHeading } from '@/components/portfolio/SectionHeading'
import { PROJECTS } from '@/lib/profile'
import { SITE_URL } from '@/lib/site'

export const Route = createFileRoute('/_public/projects')({
  // Placeholder per-page head. Deliberately plain (not pageHead): Task 7 introduces pageHead() and rewrites every
  // route's head; the canonical self-references this path so it is never missing in the meantime.
  head: () => ({
    meta: [
      { title: 'Projects — Muhammad Hisyam Kamil' },
      {
        name: 'description',
        content:
          'Four projects as case studies: the problem each answers, the role I took, the stack behind it, and where to see the live or source result.',
      },
    ],
    links: [{ rel: 'canonical', href: `${SITE_URL}/projects` }],
  }),
  component: ProjectsPage,
})

/**
 * Every project from the content model as a case study. The model carries one prose field (`summary`), the role and
 * the stack, so the card reads as: the summary sets the problem, and a labelled row gives the role, the stack and the
 * result (the live/source links). Each project is already a link target only through those external links — a
 * `/projects/$slug` page is deliberately omitted because there is no per-project content beyond this to fill it.
 */
export function ProjectsPage() {
  return (
    <>
      <section className="border-b border-frame">
        <div className="mx-auto max-w-5xl px-5 py-16 md:py-24">
          <SectionHeading
            as="h1"
            eyebrow={<Trans>Selected work</Trans>}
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
        <div className="mx-auto max-w-5xl px-5">
          <ol className="flex flex-col">
            {PROJECTS.map((project, index) => (
              <li
                key={project.slug}
                className="border-b border-border last:border-b-0"
              >
                <article className="grid gap-6 py-12 md:grid-cols-[auto_minmax(0,1fr)] md:gap-10">
                  <p
                    className="font-mono text-sm text-muted-foreground"
                    aria-hidden="true"
                  >
                    {String(index + 1).padStart(2, '0')}
                  </p>

                  <div className="flex flex-col gap-6">
                    <div className="flex flex-col gap-3">
                      <h2 className="font-display text-2xl text-foreground md:text-3xl">
                        {project.name}
                      </h2>
                      <p className="max-w-2xl text-base leading-relaxed text-muted-foreground">
                        {project.summary}
                      </p>
                    </div>

                    <dl className="grid gap-6 sm:grid-cols-3">
                      <div className="flex flex-col gap-2 border-t border-frame pt-3">
                        <dt className="font-mono text-[11px] tracking-[0.15em] text-muted-foreground uppercase">
                          <Trans>Role</Trans>
                        </dt>
                        <dd className="text-sm text-foreground">
                          {project.role}
                        </dd>
                      </div>

                      <div className="flex flex-col gap-2 border-t border-frame pt-3">
                        <dt className="font-mono text-[11px] tracking-[0.15em] text-muted-foreground uppercase">
                          <Trans>Stack</Trans>
                        </dt>
                        <dd className="flex flex-wrap gap-1.5">
                          {project.stack.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-sm border border-border px-2 py-0.5 font-mono text-xs text-muted-foreground"
                            >
                              {tech}
                            </span>
                          ))}
                        </dd>
                      </div>

                      <div className="flex flex-col gap-2 border-t border-frame pt-3">
                        <dt className="font-mono text-[11px] tracking-[0.15em] text-muted-foreground uppercase">
                          <Trans>Result</Trans>
                        </dt>
                        <dd className="flex flex-wrap items-center gap-4 text-sm">
                          {project.links.live ? (
                            <a
                              href={project.links.live}
                              target="_blank"
                              rel="noreferrer noopener"
                              className="inline-flex items-center gap-1.5 text-foreground transition-colors hover:text-muted-foreground"
                            >
                              <ArrowUpRight
                                className="size-4"
                                aria-hidden="true"
                              />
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
                              <Trans>Source</Trans>
                            </a>
                          ) : null}
                        </dd>
                      </div>
                    </dl>
                  </div>
                </article>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  )
}
