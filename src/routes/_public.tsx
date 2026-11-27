import { createFileRoute, Outlet } from '@tanstack/react-router'
import { useLingui } from '@lingui/react/macro'

import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { useStoredLocale } from '@/i18n'

export const Route = createFileRoute('/_public')({
  component: PublicLayout,
})

export function PublicLayout() {
  const { i18n } = useLingui()
  // Applied here rather than in the root shell so it runs after this match subtree has hydrated (see `useStoredLocale`).
  useStoredLocale(i18n)

  return (
    /*
      `pt-16` on `<main>` clears the fixed header. Below `md` the fixed bottom dock covers the viewport bottom, so the
      page reserves the dock height plus the safe-area inset *below the footer* — the last row on every page (including
      the footer colophon) sits clear of the dock instead of behind it. The matching `scroll-padding-bottom` lives in
      `styles.css`.
    */
    <div className="flex min-h-screen flex-col pb-[calc(var(--dock-height)_+_env(safe-area-inset-bottom)_+_1.25rem)] md:pb-0">
      <Header />
      <main className="flex-1 pt-16">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
