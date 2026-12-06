import {
  describe,
  it,
  expect,
  vi
} from 'vitest'
import { render } from '@nanoviews/testing-library'
import { signal } from 'nanoviews/store'
import {
  b,
  component$,
  div,
  li,
  section,
  ul
} from 'nanoviews'
import { RegularMasonryGrid as VanillaRegularMasonryGrid } from '@masonry-grid/vanilla'
import {
  RegularMasonryGrid,
  BalancedMasonryGrid,
  Frame,
  SpannedMasonryGrid,
  SpannedFrame,
  useMasonryGrid
} from './index.js'

describe('nanoviews', () => {
  describe('RegularMasonryGrid', () => {
    it('should render with default div element', () => {
      const { target } = render(RegularMasonryGrid())

      expect(target.firstElementChild?.tagName).toBe('DIV')
    })

    it('should render with custom element using as prop', () => {
      const { target } = render(RegularMasonryGrid({
        as: section
      }))
      const gridElement = target.querySelector('section')!

      expect(gridElement).toBeInTheDocument()
      expect(gridElement.style.display).toBe('grid')
      expect(gridElement.style.overflow).toBe('hidden')
    })

    it('should apply frameWidth prop to grid styles', () => {
      const { target } = render(RegularMasonryGrid({
        frameWidth: 200
      }))
      const gridElement = target.firstElementChild as HTMLDivElement

      expect(gridElement.style.gridTemplateColumns).toBe('repeat(auto-fill, minmax(200px, 1fr))')
    })

    it('should apply frameWidth prop with string value', () => {
      const { target } = render(RegularMasonryGrid({
        frameWidth: '15rem'
      }))
      const gridElement = target.firstElementChild as HTMLDivElement

      expect(gridElement.style.gridTemplateColumns).toBe('repeat(auto-fill, minmax(15rem, 1fr))')
    })

    it('should apply gap prop to grid styles', () => {
      const { target } = render(RegularMasonryGrid({
        gap: 10
      }))
      const gridElement = target.firstElementChild as HTMLDivElement

      expect(gridElement.style.gap).toBe('10px')
    })

    it('should apply gap prop with string value', () => {
      const { target } = render(RegularMasonryGrid({
        gap: '1rem'
      }))
      const gridElement = target.firstElementChild as HTMLDivElement

      expect(gridElement.style.gap).toBe('1rem')
    })

    it('should follow signals in props', () => {
      const $gap = signal(10)
      const { target } = render(RegularMasonryGrid({
        gap: $gap
      }))
      const gridElement = target.firstElementChild as HTMLDivElement

      $gap(20)

      expect(gridElement.style.gap).toBe('20px')
    })

    it('should pass through custom class', () => {
      const { target } = render(RegularMasonryGrid({
        class: 'custom-grid'
      }))

      expect(target.firstElementChild).toHaveClass('custom-grid')
    })

    it('should merge custom styles with default styles', () => {
      const { target } = render(RegularMasonryGrid({
        frameWidth: 200,
        style: {
          backgroundColor: 'red'
        }
      }))
      const gridElement = target.firstElementChild as HTMLDivElement

      expect(gridElement.style.display).toBe('grid')
      expect(gridElement.style.gridTemplateColumns).toBe('repeat(auto-fill, minmax(200px, 1fr))')
      expect(gridElement.style.backgroundColor).toBe('red')
    })

    it('should not override existing gridTemplateColumns in custom style', () => {
      const { target } = render(RegularMasonryGrid({
        frameWidth: 200,
        style: {
          gridTemplateColumns: 'repeat(3, 1fr)'
        }
      }))
      const gridElement = target.firstElementChild as HTMLDivElement

      expect(gridElement.style.gridTemplateColumns).toBe('repeat(3, 1fr)')
    })

    it('should not override existing gap in custom style', () => {
      const { target } = render(RegularMasonryGrid({
        gap: 10,
        style: {
          gap: '2rem'
        }
      }))
      const gridElement = target.firstElementChild as HTMLDivElement

      expect(gridElement.style.gap).toBe('2rem')
    })

    it('should init the masonry grid on the container element', () => {
      const { target } = render(RegularMasonryGrid()(
        Frame({
          width: 1,
          height: 1
        })
      ))
      const gridElement = target.firstElementChild as HTMLDivElement

      // The grid appends a marker element to measure the frame width
      expect(gridElement.children.length).toBe(2)
    })

    it('should not init the masonry grid while disabled', () => {
      const $disabled = signal(true)
      const { target } = render(RegularMasonryGrid({
        disabled: $disabled
      })(
        Frame({
          width: 1,
          height: 1
        })
      ))
      const gridElement = target.firstElementChild as HTMLDivElement

      expect(gridElement.children.length).toBe(1)

      $disabled(false)

      expect(gridElement.children.length).toBe(2)

      $disabled(true)

      expect(gridElement.children.length).toBe(1)
    })

    it('should pass the container element to the ref and keep the grid', () => {
      const ref = vi.fn()
      const $ref = signal<HTMLElement | null>(null)
      const { target, destroy } = render(div()(
        RegularMasonryGrid({
          ref
        }),
        RegularMasonryGrid({
          ref: $ref
        })(
          Frame({
            width: 1,
            height: 1
          })
        )
      ))
      const [first, second] = target.firstElementChild!.children

      expect(ref).toHaveBeenLastCalledWith(first)
      expect($ref()).toBe(second)
      expect(second.children.length).toBe(2)

      destroy()

      expect(ref).toHaveBeenLastCalledWith(null)
      expect($ref()).toBeNull()
    })
  })

  describe('BalancedMasonryGrid', () => {
    it('should work with custom elements', () => {
      const { target } = render(BalancedMasonryGrid({
        as: ul,
        gap: 10
      })(
        Frame({
          as: li,
          width: 1,
          height: 1
        })(
          'Item 1'
        ),
        Frame({
          as: li,
          width: 3,
          height: 2
        })(
          'Item 2'
        )
      ))
      const gridElement = target.querySelector('ul')!

      expect(gridElement.style.gap).toBe('10px')
      expect(gridElement.querySelectorAll('li').length).toBe(2)
    })
  })

  describe('Frame', () => {
    it('should render with default div element', () => {
      const { target } = render(Frame({
        width: 1,
        height: 1
      }))

      expect(target.firstElementChild?.tagName).toBe('DIV')
    })

    it('should set CSS variables and aspect ratio', () => {
      const { target } = render(Frame({
        width: 16,
        height: 9
      }))
      const frameElement = target.firstElementChild as HTMLDivElement

      expect(frameElement.style.getPropertyValue('--width')).toBe('16')
      expect(frameElement.style.getPropertyValue('--height')).toBe('9')
      expect(frameElement.style.aspectRatio).toBe('var(--width) / var(--height)')
    })

    it('should follow signals in size props', () => {
      const $width = signal(1)
      const { target } = render(Frame({
        width: $width,
        height: 1
      }))
      const frameElement = target.firstElementChild as HTMLDivElement

      $width(2)

      expect(frameElement.style.getPropertyValue('--width')).toBe('2')
    })

    it('should merge custom styles with aspect ratio styles', () => {
      const { target } = render(Frame({
        width: 1,
        height: 1,
        style: {
          backgroundColor: 'blue'
        }
      }))
      const frameElement = target.firstElementChild as HTMLDivElement

      expect(frameElement.style.backgroundColor).toBe('blue')
      expect(frameElement.style.getPropertyValue('--width')).toBe('1')
    })

    it('should render children content', () => {
      const { target } = render(Frame({
        width: 1,
        height: 1,
        class: 'frame'
      })(
        b()(
          'Hello Frame'
        )
      ))
      const frameElement = target.firstElementChild!

      expect(frameElement).toHaveClass('frame')
      expect(frameElement.querySelector('b')).toHaveTextContent('Hello Frame')
    })
  })

  describe('SpannedMasonryGrid', () => {
    it('should set CSS variables for frame width, gap and precision', () => {
      const { target } = render(SpannedMasonryGrid({
        frameWidth: 100,
        gap: 10
      }))
      const gridElement = target.firstElementChild as HTMLDivElement

      expect(gridElement.style.getPropertyValue('--frame-width')).toBe('100px')
      expect(gridElement.style.getPropertyValue('--gap')).toBe('10px')
      expect(gridElement.style.getPropertyValue('--precision')).toBe('10')
    })

    it('should fall back to zero gap if gap is not provided', () => {
      const { target } = render(SpannedMasonryGrid({
        frameWidth: 100
      })(
        SpannedFrame({
          width: 1,
          height: 1
        })(
          b()(
            'Item 1'
          )
        )
      ))
      const frameInnerStyle = getComputedStyle(target.querySelector('b')!.parentElement!)

      expect([
        frameInnerStyle.top,
        frameInnerStyle.right,
        frameInnerStyle.bottom,
        frameInnerStyle.left
      ]).toEqual(['0px', '0px', '0px', '0px'])
    })

    it('should apply inner styles', () => {
      const { target } = render(SpannedMasonryGrid({
        innerStyle: {
          backgroundColor: 'red'
        }
      })(
        SpannedFrame({
          width: 1,
          height: 1,
          innerStyle: {
            backgroundColor: 'blue'
          }
        })(
          b()(
            'Item 1'
          )
        )
      ))
      const gridInner = target.firstElementChild!.firstElementChild as HTMLDivElement
      const frameInner = target.querySelector('b')!.parentElement!

      expect(gridInner.style.backgroundColor).toBe('red')
      expect(gridInner.style.display).toBe('grid')
      expect(frameInner.style.backgroundColor).toBe('blue')
      expect(frameInner.style.position).toBe('absolute')
    })
  })

  describe('useMasonryGrid', () => {
    it('should init the masonry grid on the element from the ref', () => {
      const CustomGrid = component$(() => {
        const $container = useMasonryGrid({
          type: VanillaRegularMasonryGrid
        })

        return section({
          ref: $container,
          style: {
            display: 'grid'
          }
        })()
      })
      const { target } = render(CustomGrid())

      // The marker of the grid
      expect(target.querySelector('section')!.children.length).toBe(1)
    })
  })
})
