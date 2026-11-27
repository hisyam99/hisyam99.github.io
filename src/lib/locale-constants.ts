/**
 * Single source of truth for locale-related constants, types, and helpers.
 *
 * Why this file exists:
 * - Locale config tersebar di 3 file (`i18n.ts`, `start.ts`, `services/locale.ts`)
 *   dengan duplikasi array `SUPPORTED_LOCALES`, tipe `Locale`, dan fallback `'id'`.
 * - Hardcoded string `'id'` dan `'en'` rawan typo. Semua mengarah ke sini.
 * - Helpers seperti `resolveLocale` dan `getOppositeLocale` dipakai di beberapa tempat.
 */

export const SUPPORTED_LOCALES = ['id', 'en'] as const
export type Locale = (typeof SUPPORTED_LOCALES)[number]

export const DEFAULT_LOCALE: Locale = 'en'

export function isLocale(value: string): value is Locale {
  return SUPPORTED_LOCALES.includes(value as Locale)
}

/**
 * Normalise raw locale string ke `Locale` yang dikenali.
 * Fallback ke `DEFAULT_LOCALE` kalau tidak cocok.
 * Handle `en-US` → `en`, `id-ID` → `id`, dll.
 */
export function resolveLocale(raw: string | undefined | null): Locale {
  if (!raw) return DEFAULT_LOCALE
  const normalized = raw.toLowerCase().split('-')[0] ?? ''
  return isLocale(normalized) ? normalized : DEFAULT_LOCALE
}

/** Lawan locale untuk toggle. ({@link DEFAULT_LOCALE} ↔ satunya) */
export function getOppositeLocale(locale: Locale): Locale {
  return locale === 'id' ? 'en' : 'id'
}

/** Nama-nama locale buat display di UI */
export const LOCALE_LABELS: Record<Locale, string> = {
  id: 'ID',
  en: 'EN',
}

/** Durasi cookie locale (1 tahun) */
export const LOCALE_COOKIE_MAX_AGE = 60 * 60 * 24 * 365
