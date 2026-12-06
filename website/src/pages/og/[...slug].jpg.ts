import { getCollection } from 'astro:content'
import { OGImageRoute } from 'astro-og-canvas'
import {
  getOgTitle,
  hasOgImage
} from '../../og-image.ts'

const fonts = './node_modules/@fontsource'
const entries = await getCollection('docs', hasOgImage)

// Word joiners keep the names of the packages on one line: Inter has no non-breaking hyphen
function keepNames(text: string) {
  return text.replace(/@masonry-grid\/[\w-]+/g, name => name.replace(/[-/]/g, '\u2060$&\u2060'))
}

// The image that social networks and chats show for a link to a page, at /og/<page id>.jpg
export const {
  getStaticPaths,
  GET
} = await OGImageRoute({
  pages: Object.fromEntries(entries.map(entry => [
    entry.id,
    {
      title: keepNames(getOgTitle(entry)),
      description: keepNames(entry.data.description ?? '')
    }
  ])),
  // The route has the extension, so it needs no trailing slash
  getSlug: id => id,
  getImageOptions: (_id, { title, description }) => ({
    title,
    description,
    // CanvasKit draws no SVG, so this is src/assets/logo.svg at the size the image shows it
    logo: {
      path: './src/assets/og-logo.png'
    },
    // The background of the dark theme, and the first color of the logo
    bgGradient: [[23, 24, 28], [33, 33, 74]],
    border: {
      color: [99, 102, 241],
      width: 12,
      side: 'inline-start'
    },
    // The longest titles and descriptions of the pages fit in the image with these sizes
    padding: 64,
    font: {
      title: {
        size: 60,
        lineHeight: 1.15,
        weight: 'Bold',
        families: ['Inter']
      },
      description: {
        color: [191, 193, 201],
        size: 30,
        lineHeight: 1.4,
        families: ['Inter']
      }
    },
    fonts: [
      `${fonts}/inter/files/inter-latin-700-normal.woff2`,
      `${fonts}/inter/files/inter-latin-400-normal.woff2`
    ],
    format: 'JPEG',
    quality: 90
  })
})
