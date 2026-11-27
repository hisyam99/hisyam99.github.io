import { defineConfig } from '@rstest/core'
import { withRsbuildConfig } from '@rstest/adapter-rsbuild'
import type { RsbuildConfig } from '@rsbuild/core'

export default defineConfig({
  // Inherit test-relevant Rsbuild config (pluginReact, pluginTailwindcss, tools.rspack, etc.)
  // while automatically dropping dev-server, html, and output-only options.
  extends: withRsbuildConfig({
    modifyRsbuildConfig: (config: RsbuildConfig): RsbuildConfig => {
      // tanstackStart() plugin name is 'tanstack-start-rsbuild'. It does SSR/Start-specific
      // Rsbuild lifecycle wiring that conflicts with Rstest's internal dev server.
      // Strip it so only pluginReact and pluginTailwindcss are inherited by the test runner.
      //
      // RsbuildPlugins element type: LooseRsbuildPlugin | Falsy | Promise<...> | RsbuildPlugins
      // We narrow to LooseRsbuildPlugin (has { name: string }) via the 'name' property check.
      if (Array.isArray(config.plugins)) {
        config.plugins = config.plugins.filter((p) => {
          if (p == null || typeof p === 'boolean') return false
          if (Array.isArray(p) || p instanceof Promise) return true
          // p is LooseRsbuildPlugin here — has required `name: string`
          return (p as { name: string }).name !== 'tanstack-start-rsbuild'
        })
      }

      // Filter falsy entries from tools.rspack.plugins when rspack is a plain config object
      // (ToolsRspackConfig is OneOrMany<RspackConfiguration | ((config, ctx) => ...)>).
      // We only touch the object form — the function form has no .plugins to filter.
      const rspack = config.tools?.rspack
      if (
        rspack != null &&
        typeof rspack !== 'function' &&
        !Array.isArray(rspack)
      ) {
        const rspackObj = rspack as { plugins?: unknown[] }
        if (Array.isArray(rspackObj.plugins)) {
          rspackObj.plugins = rspackObj.plugins.filter(Boolean)
        }
      }

      return config
    },
  }),
  passWithNoTests: true,
})
