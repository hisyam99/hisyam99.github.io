import { useEffect, useRef } from 'react'
import { setupI18n, i18n as defaultI18n, type I18n } from '@lingui/core'
import { messages as idMessages } from './locales/id/messages'
import { messages as enMessages } from './locales/en/messages'
import {
  type Locale,
  DEFAULT_LOCALE,
  resolveLocale,
  LOCALE_COOKIE_MAX_AGE,
} from '@/lib/locale-constants'

export type { Locale }

// Initial setup of global i18n instance
defaultI18n.load({
  id: idMessages,
  en: enMessages,
})
defaultI18n.activate(DEFAULT_LOCALE)

export function createI18n(locale: Locale): I18n {
  const instance = setupI18n({
    locale,
    messages: {
      id: idMessages,
      en: enMessages,
    },
  })
  instance.activate(locale)
  defaultI18n.activate(locale)
  return instance
}

function setLocaleCookie(locale: Locale) {
  document.cookie = `locale=${locale}; Max-Age=${LOCALE_COOKIE_MAX_AGE}; Path=/; SameSite=Lax`
}

export function activateLocale(i18n: I18n, locale: Locale): void {
  i18n.activate(locale)
  defaultI18n.activate(locale)
  if (typeof document !== 'undefined') {
    document.documentElement.lang = locale
    document.documentElement.dataset.locale = locale
    setLocaleCookie(locale)
  }
}

export function getStoredLocale(): Locale {
  if (typeof document === 'undefined') return DEFAULT_LOCALE
  const match = /(?:^|;\s*)locale=([^;]+)/.exec(document.cookie)
  return resolveLocale(match?.[1])
}

/**
 * Applies the persisted locale after the page's own tree has hydrated, in one `useEffect`.
 *
 * The prerendered HTML is always `DEFAULT_LOCALE` — a static host has no request cookie for the locale — so the first
 * client render must be too, or React reports a hydration mismatch. Reading and activating the stored choice in the
 * root shell's mount effect is not safe: React 19 hydrates the shell before the nested route matches (they sit under a
 * `<Suspense>` boundary), so a store change there forces a synchronous re-render while fibers are still hydrating and
 * React throws a hydration mismatch. Called from a component *inside* the matched tree instead (the page layout, the
 * not-found page), the whole subtree has already hydrated, so the swap is a plain update. `activateLocale` keeps the
 * cookie and `document.documentElement.lang/dataset.locale` in step, so the toggle and persistence keep working.
 */
export function useStoredLocale(i18n: I18n): void {
  // Lingui's context returns a fresh `i18n` proxy after each activation, so this runs once per mount and captures the
  // instance by ref instead of reacting to that unstable identity (which would loop).
  const instance = useRef(i18n)
  useEffect(() => {
    // `activateLocale` also mirrors the locale onto the cookie and `document.documentElement.lang/dataset.locale`, so a
    // default visit ends up set up exactly like a stored one.
    activateLocale(instance.current, getStoredLocale())
  }, [])
}
