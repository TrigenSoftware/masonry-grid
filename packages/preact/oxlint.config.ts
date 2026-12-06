import { defineConfig } from '@trigen/oxlint'
import moduleConfig from '@trigen/oxlint-config/module'
import reactConfig from '@trigen/oxlint-config/react'
import storybookConfig from '@trigen/oxlint-config/storybook'
import testConfig from '@trigen/oxlint-config/test'
import tsTypeCheckedConfig from '@trigen/oxlint-config/typescript-type-checked'
import rootConfig from '../../oxlint.config.ts'

export default defineConfig({
  extends: [
    rootConfig,
    moduleConfig,
    reactConfig,
    tsTypeCheckedConfig,
    testConfig,
    storybookConfig
  ],
  env: {
    node: true
  },
  rules: {
    // `CSSProperties` of Preact takes the keys of `CSSStyleDeclaration`, iterator included,
    // so the rule mistakes a style object for an iterable
    'typescript/no-misused-spread': 'off'
  }
})
