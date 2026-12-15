import { defineConfig } from 'oxlint'
import config from 'oxlint-config-alexandernanberg/oxlint/react'

export default defineConfig({
  extends: [config],
  ignorePatterns: ['**/dist/**'],
  overrides: [
    {
      // These parse lfc.se's untyped JSON responses through loose `any`
      // accessors and validate each field by hand. Typing the raw payloads is
      // its own refactor.
      files: ['packages/api/src/client.ts', 'packages/api/src/parsers.ts'],
      rules: {
        'typescript/no-explicit-any': 'off',
        'typescript/no-unsafe-argument': 'off',
        'typescript/no-unsafe-assignment': 'off',
        'typescript/no-unsafe-call': 'off',
        'typescript/no-unsafe-member-access': 'off',
        'typescript/no-unsafe-return': 'off',
      },
    },
    {
      // Sequential awaits here are deliberate: posts are claimed in order and
      // Expo/Redis calls are batched without fanning out.
      files: ['apps/worker/**'],
      rules: {
        'no-await-in-loop': 'off',
      },
    },
  ],
})
