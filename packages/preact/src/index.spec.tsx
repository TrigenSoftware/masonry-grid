import {
  describe,
  it,
  expect,
  vi,
  afterEach
} from 'vitest'
import { createRef } from 'preact'
import {
  render,
  cleanup
} from '@testing-library/preact'
import {
  RegularMasonryGrid,
  BalancedMasonryGrid,
  Frame,
  SpannedMasonryGrid,
  SpannedFrame
} from './index.js'

describe('preact', () => {
  afterEach(() => {
    cleanup()
  })

  describe('RegularMasonryGrid', () => {
    it('should render with default div element', () => {
      const { container } = render(
        <RegularMasonryGrid/>
      )
      const gridElement = container.querySelector('div')

      expect(gridElement).toBeInTheDocument()
    })

    it('should render with custom element using as prop', () => {
      const { container } = render(
        <RegularMasonryGrid as='section'/>
      )
      const gridElement = container.querySelector('section') as HTMLElement

      expect(gridElement).toBeInTheDocument()
      expect(gridElement.style.display).toBe('grid')
      expect(gridElement.style.overflow).toBe('hidden')
    })

    it('should apply frameWidth prop to grid styles', () => {
      const { container } = render(
        <RegularMasonryGrid frameWidth={200}/>
      )
      const gridElement = container.querySelector('div[style]') as HTMLDivElement

      expect(gridElement.style.gridTemplateColumns).toBe('repeat(auto-fill, minmax(200px, 1fr))')
    })

    it('should apply frameWidth prop with string value', () => {
      const { container } = render(
        <RegularMasonryGrid frameWidth='15rem'/>
      )
      const gridElement = container.querySelector('div[style]') as HTMLDivElement

      expect(gridElement.style.gridTemplateColumns).toBe('repeat(auto-fill, minmax(15rem, 1fr))')
    })

    it('should apply gap prop to grid styles', () => {
      const { container } = render(
        <RegularMasonryGrid gap={10}/>
      )
      const gridElement = container.querySelector('div') as HTMLDivElement

      expect(gridElement.style.gap).toBe('10px')
    })

    it('should apply gap prop with string value', () => {
      const { container } = render(
        <RegularMasonryGrid gap='1rem'/>
      )
      const gridElement = container.querySelector('div') as HTMLDivElement

      expect(gridElement.style.gap).toBe('1rem')
    })

    it('should pass through custom className', () => {
      const { container } = render(
        <RegularMasonryGrid className='custom-grid'/>
      )
      const gridElement = container.querySelector('div')

      expect(gridElement).toHaveClass('custom-grid')
    })

    it('should merge custom styles with default styles', () => {
      const { container } = render(
        <RegularMasonryGrid
          style={{
            backgroundColor: 'red'
          }}
        />
      )
      const gridElement = container.querySelector('div') as HTMLDivElement

      expect(gridElement.style.display).toBe('grid')
      expect(gridElement.style.overflow).toBe('hidden')
      expect(gridElement.style.backgroundColor).toBe('red')
    })

    it('should not override existing gridTemplateColumns in custom style', () => {
      const { container } = render(
        <RegularMasonryGrid
          frameWidth={200}
          style={{
            gridTemplateColumns: 'repeat(3, 1fr)'
          }}
        />
      )
      const gridElement = container.querySelector('div') as HTMLDivElement

      expect(gridElement.style.gridTemplateColumns).toBe('repeat(3, 1fr)')
    })

    it('should not override existing gap in custom style', () => {
      const { container } = render(
        <RegularMasonryGrid
          gap={10}
          style={{
            gap: '2rem'
          }}
        />
      )
      const gridElement = container.querySelector('div') as HTMLDivElement

      expect(gridElement.style.gap).toBe('2rem')
    })

    it('should init the masonry grid on the container element', () => {
      const { container } = render(
        <RegularMasonryGrid>
          <Frame
            width={1}
            height={1}
          />
        </RegularMasonryGrid>
      )
      const gridElement = container.firstElementChild as HTMLDivElement

      // The grid appends a marker element to measure the frame width
      expect(gridElement.children.length).toBe(2)
    })

    it('should pass the ref object to the container element', () => {
      const ref = createRef<HTMLDivElement>()
      const { container } = render(
        <RegularMasonryGrid ref={ref}/>
      )

      expect(ref.current).toBe(container.firstElementChild)
    })

    it('should call the callback ref with the container element', () => {
      const ref = vi.fn()
      const { container, unmount } = render(
        <RegularMasonryGrid ref={ref}/>
      )

      expect(ref).toHaveBeenLastCalledWith(container.firstElementChild)

      unmount()

      expect(ref).toHaveBeenLastCalledWith(null)
    })
  })

  describe('Frame', () => {
    it('should render with default div element', () => {
      const { container } = render(
        <Frame
          width={4}
          height={3}
        />
      )
      const frameElement = container.querySelector('div')

      expect(frameElement).toBeInTheDocument()
    })

    it('should render with custom element using as prop', () => {
      const { container } = render(
        <Frame
          as='li'
          width={4}
          height={3}
        />
      )
      const frameElement = container.querySelector('li')

      expect(frameElement).toBeInTheDocument()
      expect(container.querySelector('div')).not.toBeInTheDocument()
    })

    it('should set CSS variables for aspect ratio', () => {
      const { container } = render(
        <Frame
          width={16}
          height={9}
        />
      )
      const frameElement = container.querySelector('div') as HTMLElement

      expect(frameElement.style.getPropertyValue('--width')).toBe('16')
      expect(frameElement.style.getPropertyValue('--height')).toBe('9')
    })

    it('should set aspect-ratio CSS property', () => {
      const { container } = render(
        <Frame
          width={4}
          height={3}
        />
      )
      const frameElement = container.querySelector('div') as HTMLElement

      expect(frameElement.style.aspectRatio).toBe('var(--width) / var(--height)')
    })

    it('should merge custom styles with aspect ratio styles', () => {
      const { container } = render(
        <Frame
          width={1}
          height={1}
          style={{
            backgroundColor: 'blue',
            padding: '10px'
          }}
        />
      )
      const frameElement = container.querySelector('div') as HTMLElement

      expect(frameElement.style.backgroundColor).toBe('blue')
      expect(frameElement.style.padding).toBe('10px')
      expect(frameElement.style.getPropertyValue('--width')).toBe('1')
      expect(frameElement.style.getPropertyValue('--height')).toBe('1')
    })

    it('should pass through className and other props', () => {
      const { container } = render(
        <Frame
          className='frame-item'
          width={1}
          height={1}
          data-id='frame-1'
        />
      )
      const frameElement = container.querySelector('div')

      expect(frameElement).toHaveClass('frame-item')
      expect(frameElement).toHaveAttribute('data-id', 'frame-1')
    })

    it('should render children content', () => {
      const { container } = render(
        <Frame
          width={1}
          height={1}
        >
          <b>Hello Frame</b>
        </Frame>
      )
      const imgElement = container.querySelector('b')

      expect(imgElement).toBeInTheDocument()
    })
  })

  describe('SpannedMasonryGrid', () => {
    it('should fall back to zero gap if gap is not provided', () => {
      const { container } = render(
        <SpannedMasonryGrid frameWidth={100}>
          <SpannedFrame
            width={1}
            height={1}
          >
            <b>Item 1</b>
          </SpannedFrame>
        </SpannedMasonryGrid>
      )
      const frameInnerStyle = getComputedStyle(container.querySelector('b')!.parentElement!)

      expect([
        frameInnerStyle.top,
        frameInnerStyle.right,
        frameInnerStyle.bottom,
        frameInnerStyle.left
      ]).toEqual(['0px', '0px', '0px', '0px'])
    })

    it('should pass the ref to the outer element', () => {
      const ref = createRef<HTMLElement>()
      const { container } = render(
        <SpannedMasonryGrid
          ref={ref}
          as='section'
        />
      )

      expect(ref.current).toBe(container.querySelector('section'))
    })
  })

  describe('Integration', () => {
    it('should render RegularMasonryGrid with Frame children', () => {
      const { container } = render(
        <RegularMasonryGrid frameWidth={200}>
          <Frame
            width={1}
            height={1}
          >
            Item 1
          </Frame>
          <Frame
            width={2}
            height={3}
          >
            Item 2
          </Frame>
        </RegularMasonryGrid>
      )
      const gridElement = container.querySelector('div')
      const frames = container.querySelectorAll('[style*="--width"]')

      expect(gridElement).toBeInTheDocument()
      expect(frames.length).toBe(2)
    })

    it('should work with BalancedMasonryGrid and custom elements', () => {
      const { container } = render(
        <BalancedMasonryGrid
          as='ul'
          gap={10}
        >
          <Frame
            as='li'
            width={1}
            height={1}
          >
            Item 1
          </Frame>
          <Frame
            as='li'
            width={3}
            height={2}
          >
            Item 2
          </Frame>
        </BalancedMasonryGrid>
      )
      const gridElement = container.querySelector('ul')
      const frames = container.querySelectorAll('li')

      expect(gridElement).toBeInTheDocument()
      expect(frames.length).toBe(2)
    })
  })
})
