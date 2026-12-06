import { defineConfig } from 'astro/config'
import starlight from '@astrojs/starlight'
import llmsTxt from 'starlight-llms-txt'
import { viewTransitions } from 'astro-vtbot/starlight-view-transitions'

const isProduction = process.env.NODE_ENV === 'production'

export default defineConfig({
  site: 'https://masonry-grid.js.org',
  // GitHub Pages serves every page from its directory: a link without the slash costs a redirect
  trailingSlash: 'always',
  integrations: [
    starlight({
      title: 'Masonry Grid',
      titleDelimiter: '⭐️',
      description: 'A fast, lightweight masonry grid layout library built on CSS Grid, for vanilla JavaScript, React, Preact, Svelte, SolidJS and Nanoviews.',
      logo: {
        src: './src/assets/logo.svg'
      },
      favicon: '/favicon.ico',
      head: [
        {
          tag: 'meta',
          attrs: {
            name: 'google-site-verification',
            content: 'JbpBLn9A_qAr4OqSunPoFWeahyME9dMplBMUsaOK_I4'
          }
        },
        {
          // The image of the home page, for the pages without their own, such as 404
          tag: 'meta',
          attrs: {
            property: 'og:image',
            content: 'https://masonry-grid.js.org/og/index.jpg'
          }
        },
        {
          tag: 'meta',
          attrs: {
            property: 'og:image:width',
            content: '1200'
          }
        },
        {
          tag: 'meta',
          attrs: {
            property: 'og:image:height',
            content: '630'
          }
        },
        {
          tag: 'meta',
          attrs: {
            property: 'og:image:type',
            content: 'image/jpeg'
          }
        },
        {
          tag: 'meta',
          attrs: {
            property: 'og:image:alt',
            content: 'Masonry Grid: fast, lightweight masonry layout for JavaScript'
          }
        },
        {
          tag: 'meta',
          attrs: {
            name: 'twitter:image',
            content: 'https://masonry-grid.js.org/og/index.jpg'
          }
        },
        {
          tag: 'meta',
          attrs: {
            name: 'twitter:image:alt',
            content: 'Masonry Grid: fast, lightweight masonry layout for JavaScript'
          }
        },
        isProduction && {
          tag: 'script',
          attrs: {
            src: 'https://cloud.umami.is/script.js',
            'data-website-id': 'cc85009f-3dcf-4cf0-a2e3-f74066dce2e4',
            defer: true
          }
        }
      ].filter(Boolean),
      social: [
        {
          label: 'GitHub',
          icon: 'github',
          href: 'https://github.com/TrigenSoftware/masonry-grid'
        }
      ],
      editLink: {
        baseUrl: 'https://github.com/TrigenSoftware/masonry-grid/edit/main/website/'
      },
      // Social cards of the pages: full titles and their own images in place of the site-wide one above
      routeMiddleware: './src/route-data.ts',
      plugins: [
        llmsTxt({
          description: 'Masonry Grid is a fast, lightweight masonry layout library built on CSS Grid, with packages for vanilla JavaScript, React, Preact, Svelte, SolidJS and Nanoviews.',
          details: [
            '- `@masonry-grid/vanilla` has the `RegularMasonryGrid` and `BalancedMasonryGrid` classes for a CSS Grid container. The framework packages wrap them in components: `RegularMasonryGrid`, `BalancedMasonryGrid`, `SpannedMasonryGrid`, `Frame` and `SpannedFrame`.',
            '- Every frame needs its aspect ratio up front, as the `width` and `height` props of `Frame` or the `--width` and `--height` CSS variables: the layout is computed from the ratios, not from measured heights.',
            '- `RegularMasonryGrid` keeps the order of the frames. `BalancedMasonryGrid` reorders the frames within rows with the CSS `order` property to make the grid shorter. `SpannedMasonryGrid` is an experimental CSS-only layout that works without JavaScript.'
          ].join('\n'),
          // A set per package, for an assistant that works with one framework
          customSets: [
            {
              label: 'Vanilla JavaScript',
              description: 'the classes of @masonry-grid/vanilla and their examples',
              paths: ['api/vanilla', 'examples/vanilla-*']
            },
            {
              label: 'React',
              description: 'the components of @masonry-grid/react and their examples',
              paths: ['api/react', 'examples/react-*']
            },
            {
              label: 'Preact',
              description: 'the components of @masonry-grid/preact and their examples',
              paths: ['api/preact', 'examples/preact-*']
            },
            {
              label: 'Svelte',
              description: 'the components and the action of @masonry-grid/svelte and their examples',
              paths: ['api/svelte', 'examples/svelte-*']
            },
            {
              label: 'SolidJS',
              description: 'the components of @masonry-grid/solid-js and their examples',
              paths: ['api/solid-js', 'examples/solid-*']
            },
            {
              label: 'Nanoviews',
              description: 'the components of @masonry-grid/nanoviews and their examples',
              paths: ['api/nanoviews', 'examples/nanoviews-*']
            }
          ],
          promote: ['index*', 'getting-started*', 'guides/**', 'api/**'],
          demote: ['examples/**', 'articles/**'],
          // The abridged set keeps the reference: the articles retell it, and the examples are live previews
          exclude: ['examples/**', 'articles/**']
        }),
        viewTransitions()
      ],
      sidebar: [
        {
          label: 'Start Here',
          items: [{
            autogenerate: {
              directory: 'getting-started'
            }
          }]
        },
        {
          label: 'Guides',
          items: [{
            autogenerate: {
              directory: 'guides'
            }
          }]
        },
        {
          label: 'API Reference',
          items: [{
            autogenerate: {
              directory: 'api'
            }
          }]
        },
        {
          label: 'Examples',
          items: [{
            autogenerate: {
              directory: 'examples'
            }
          }]
        }
      ],
      customCss: ['./src/styles/global.css']
    })
  ]
})
