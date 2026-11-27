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
