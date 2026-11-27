import { defineConfig } from '@rsbuild/core'
import { pluginReact } from '@rsbuild/plugin-react'
import { pluginTailwindcss } from '@rsbuild/plugin-tailwindcss'
import { tanstackStart } from '@tanstack/react-start/plugin/rsbuild'
import { RsdoctorRspackPlugin } from '@rsdoctor/rspack-plugin'
import { linguiMacroSwcPlugin } from '@lingui/swc-plugin/options'

export default defineConfig({
  server: {
    port: 3000,
    host: '0.0.0.0',
  },
  plugins: [pluginReact(), pluginTailwindcss(), tanstackStart()],
  tools: {
    swc: {
      jsc: {
        experimental: {
          plugins: [linguiMacroSwcPlugin()],
        },
      },
    },
    rspack: {
      plugins: [
        process.env.RSDOCTOR === 'true' &&
          new RsdoctorRspackPlugin({
            features: {
              loader: false,
            },
          }),
      ].filter(Boolean),
    },
  },
})
