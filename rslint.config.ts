import { defineConfig, ts } from '@rslint/core'
import eslintConfigPrettier from 'eslint-config-prettier'

// Map numeric severities (0, 1, 2) to string severities ('off', 'warn', 'error') for Rslint type safety
const cleanPrettierRules = {
  rules: Object.fromEntries(
    Object.entries(eslintConfigPrettier.rules || {}).map(([key, val]) => {
      if (val === 0 || val === 'off') return [key, 'off' as const]
      if (val === 1 || val === 'warn') return [key, 'warn' as const]
      if (val === 2 || val === 'error') return [key, 'error' as const]
      return [key, val]
    }),
  ),
}

export default defineConfig([
  ts.configs.recommended,
  cleanPrettierRules,
  {
    rules: {
      // customize rules here
    },
  },
])
