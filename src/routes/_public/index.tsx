import { createFileRoute } from '@tanstack/react-router'

const SITE_URL = import.meta.env.PUBLIC_SITE_URL ?? 'https://hisyam.net'

export const Route = createFileRoute('/_public/')({
  // Placeholder per-page canonical. Deliberately not on the root route: every page states its own canonical, and
  // Task 7 replaces this with pageHead().
  head: () => ({
    links: [{ rel: 'canonical', href: `${SITE_URL}/` }],
  }),
  component: HomePage,
})

export function HomePage() {
  return (
    <section className="mx-auto max-w-5xl px-5 py-24">
      <h1 className="font-display text-4xl">Muhammad Hisyam Kamil</h1>
    </section>
  )
}
