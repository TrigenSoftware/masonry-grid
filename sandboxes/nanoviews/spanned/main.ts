import {
  div,
  h1,
  for_,
  component$,
  mount
} from 'nanoviews'
import {
  SpannedMasonryGrid,
  SpannedFrame
} from '@masonry-grid/nanoviews'
import {
  Controls,
  createControls,
  createItems
} from './controls'
import './index.css'

const App = component$(() => {
  const controls = createControls()
  const $items = createItems(() => Number(controls.$itemsCount()))

  return (
    div({
      class: 'container'
    })(
      h1()(
        'Spanned Masonry Grid - Nanoviews'
      ),
      Controls(controls),
      SpannedMasonryGrid({
        class: 'container',
        gap: () => Number(controls.$gap()),
        frameWidth: () => Number(controls.$frameWidth()),
        precision: () => Number(controls.$precision()),
        style: () => ({
          width: `${controls.$containerWidth()}%`
        })
      })(
        for_($items)(
          ($item, $index) => SpannedFrame({
            class: 'frame',
            width: () => $item().width,
            height: () => $item().height,
            innerStyle: () => ({
              backgroundColor: $item().backgroundColor
            })
          })(
            () => $index() + 1
          )
        )
      )
    )
  )
})

mount(App, document.getElementById('root')!)
