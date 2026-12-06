import {
  div,
  h1,
  p,
  li,
  ul,
  for_,
  component$,
  mount
} from 'nanoviews'
import {
  BalancedMasonryGrid,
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
        'Unordered List Masonry Grid - Nanoviews'
      ),
      p({
        class: 'description'
      })(
        'This example demonstrates using semantic HTML elements (ul/li) with the masonry grid.'
      ),
      Controls(controls),
      BalancedMasonryGrid({
        as: ul,
        class: 'container masonry-list',
        gap: () => Number(controls.$gap()),
        frameWidth: () => Number(controls.$frameWidth()),
        style: () => ({
          width: `${controls.$containerWidth()}%`
        })
      })(
        for_($items)(
          ($item, $index) => Frame({
            as: li,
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
