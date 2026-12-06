import { defineConfig } from '@trigen/oxlint'
import baseConfig from '@trigen/oxlint-config'
import testConfig from '@trigen/oxlint-config/test'

export default defineConfig({
  ignorePatterns: [
    '**/dist/',
    '**/package/',
    '**/coverage/',
    '**/storybook-static/',
    '**/.astro/',
    '**/.svelte-kit/',
    'sandboxes/',
    'website/public/sandboxes/'
  ],
  options: {
    typeAware: true,
    typeCheck: true
  },
  env: {
    browser: true
  },
  extends: [
    baseConfig,
    testConfig
  ]
})
