declare module '@fontsource-variable/bricolage-grotesque'
declare module '@fontsource-variable/hanken-grotesk'
declare module '@fontsource-variable/jetbrains-mono'

/**
 * The build-time environment. Every one of these is inlined into the bundle by `rsbuild build` — nothing is read at
 * deploy time — so a change needs a new build. `.env.example` documents them and `scripts/check-env.mjs` requires
 * them before a build; keep the three lists in step.
 */
interface ImportMetaEnv {
  readonly PUBLIC_SITE_URL?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
