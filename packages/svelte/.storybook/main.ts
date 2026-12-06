import type { StorybookConfig } from '@storybook/svelte-vite'

const config: StorybookConfig = {
  framework: '@storybook/svelte-vite',
  stories: ['../src/**/*.stories.@(ts|svelte)']
}

export default config
