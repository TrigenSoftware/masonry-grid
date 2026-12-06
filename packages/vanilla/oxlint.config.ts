import { defineConfig } from '@trigen/oxlint'
import moduleConfig from '@trigen/oxlint-config/module'
import storybookConfig from '@trigen/oxlint-config/storybook'
import testConfig from '@trigen/oxlint-config/test'
import tsTypeCheckedConfig from '@trigen/oxlint-config/typescript-type-checked'
import rootConfig from '../../oxlint.config.ts'

export default defineConfig({
  extends: [
    rootConfig,
    moduleConfig,
    tsTypeCheckedConfig,
    testConfig,
    storybookConfig
  ],
  env: {
    node: true
  },
  rules: {
    // The observers and their start and stop helpers refer to each other
    'eslint/no-use-before-define': 'off',
    'typescript/prefer-optional-chain': 'off'
  }
})
