/**
 * Single source of truth for locale-related constants, types and helpers.
 *
 * Why this file exists:
 * - Locale configuration was spread across 3 files (`i18n.ts`, `start.ts`, `services/locale.ts`)
 *   with a duplicated `SUPPORTED_LOCALES` array, `Locale` type and `'id'` fallback.
 * - Hardcoded `'id'` and `'en'` strings are typo-prone. Everything points here instead.
 * - Helpers such as `resolveLocale` and `getOppositeLocale` are used in several places.
 */

export const SUPPORTED_LOCALES = ['id', 'en'] as const
export type Locale = (typeof SUPPORTED_LOCALES)[number]

export const DEFAULT_LOCALE: Locale = 'en'

export function isLocale(value: string): value is Locale {
  return SUPPORTED_LOCALES.includes(value as Locale)
}

/**
 * Normalise a raw locale string to a recognised `Locale`.
 * Falls back to `DEFAULT_LOCALE` when it does not match.
 * Handles `en-US` → `en`, `id-ID` → `id`, and so on.
 */
export function resolveLocale(raw: string | undefined | null): Locale {
  if (!raw) return DEFAULT_LOCALE
  const normalized = raw.toLowerCase().split('-')[0] ?? ''
  return isLocale(normalized) ? normalized : DEFAULT_LOCALE
}

/** The opposite locale for the toggle. ({@link DEFAULT_LOCALE} ↔ the other) */
export function getOppositeLocale(locale: Locale): Locale {
  return locale === 'id' ? 'en' : 'id'
}

/** Locale names for display in the UI */
export const LOCALE_LABELS: Record<Locale, string> = {
  id: 'ID',
  en: 'EN',
}

/** Locale cookie lifetime (1 year) */
export const LOCALE_COOKIE_MAX_AGE = 60 * 60 * 24 * 365
