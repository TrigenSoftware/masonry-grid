import {
  div,
  h1,
  for_,
  component$,
  mount
} from 'nanoviews'
import {
  RegularMasonryGrid,
  Frame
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
        'Masonry Grid - Nanoviews'
      ),
      Controls(controls),
      RegularMasonryGrid({
        class: 'container',
        gap: () => Number(controls.$gap()),
        frameWidth: () => Number(controls.$frameWidth()),
        style: () => ({
          width: `${controls.$containerWidth()}%`
        })
      })(
        for_($items)(
          ($item, $index) => Frame({
            class: 'frame',
            width: () => $item().width,
            height: () => $item().height,
            style: () => ({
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
