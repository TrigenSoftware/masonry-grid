import {
  type Signalish,
  $get
} from 'nanoviews/store'
import {
  type CSSProperties,
  type PolymorphicProps,
  type StyleValue,
  div,
  polymorphic$
} from 'nanoviews'
import {
  RegularMasonryGrid as VanillaRegularMasonryGrid,
  BalancedMasonryGrid as VanillaBalancedMasonryGrid
} from '@masonry-grid/vanilla'
import {
  type MasonryGridConstructor,
  useMasonryGrid
} from './effect.js'
import { formatUnit } from './utils.js'

export * from './effect.js'

function getContainerStyle(
  frameWidth: number | string | undefined,
  gap: number | string | undefined
): CSSProperties {
  return {
    display: 'grid',
    overflow: 'hidden',
    gridTemplateColumns: frameWidth === undefined
      ? undefined
      : `repeat(auto-fill, minmax(${formatUnit(frameWidth)}, 1fr))`,
    gap: formatUnit(gap)
  }
}

export interface MasonryGridProps extends PolymorphicProps<'div'> {
  /**
   * Minimum width of each frame of the grid.
   * If not provided, the grid will auto-fit as many columns as possible.
   */
  frameWidth?: Signalish<number | string | undefined>
  /**
   * Grid gap between items.
   */
  gap?: Signalish<number | string | undefined>
  /**
   * If true, the MasonryGrid will not be initialized.
   */
  disabled?: Signalish<boolean | undefined>
}

/* @__NO_SIDE_EFFECTS__ */
function createComponent(type: MasonryGridConstructor) {
  return polymorphic$((
    {
      as = div,
      ref,
      frameWidth,
      gap,
      disabled,
      style,
      ...props
    }: MasonryGridProps,
    children
  ) => {
    const $container = useMasonryGrid({
      type,
      disabled
    })

    return as({
      ...props,
      ref(element) {
        $container(element)
        ref?.(element)
      },
      style: () => ({
        ...getContainerStyle($get(frameWidth), $get(gap)),
        ...$get(style)
      })
    })(
      ...children
    )
  })
}

export const RegularMasonryGrid = /* @__PURE__ */ createComponent(VanillaRegularMasonryGrid)

export const BalancedMasonryGrid = /* @__PURE__ */ createComponent(VanillaBalancedMasonryGrid)

export interface FrameProps extends PolymorphicProps<'div'> {
  /**
   * Width of the frame.
   * Not necessarily real width, but used for aspect ratio calculation.
   */
  width: Signalish<number>
  /**
   * Height of the frame.
   * Not necessarily real height, but used for aspect ratio calculation.
   */
  height: Signalish<number>
}

export const Frame = /* @__PURE__ */ polymorphic$((
  {
    as = div,
    width,
    height,
    style,
    ...props
  }: FrameProps,
  children
) => (
  as({
    ...props,
    style: () => ({
      '--width': $get(width),
      '--height': $get(height),
      aspectRatio: 'var(--width) / var(--height)',
      ...$get(style)
    })
  })(
    ...children
  )
))

export interface SpannedMasonryGridProps extends PolymorphicProps<'div'> {
  /**
   * Style for the inner container element.
   */
  innerStyle?: StyleValue
  /**
   * Minimum width of each frame of the grid.
   * If not provided, the grid will auto-fit as many columns as possible.
   */
  frameWidth?: Signalish<number | string | undefined>
  /**
   * Grid gap between items.
   */
  gap?: Signalish<number | string | undefined>
  /**
   * Precision for span calculation.
   * Affects how accurately frames will maintain their aspect ratios.
   * Higher precision results in more accurate sizes but may impact performance and cause bugs in some browsers.
   */
  precision?: Signalish<number | undefined>
}

const DEFAULT_SPAN_PRECISION = 10
const SPANNED_INNER_STYLE: CSSProperties = {
  display: 'grid',
  clipPath: 'margin-box',
  margin: 'calc(-1 * var(--gap, 0px) / 2)',
  gridTemplateColumns: 'repeat(auto-fill, minmax(var(--frame-width), 1fr))'
}

export const SpannedMasonryGrid = /* @__PURE__ */ polymorphic$((
  {
    as = div,
    precision,
    frameWidth,
    gap,
    style,
    innerStyle,
    ...props
  }: SpannedMasonryGridProps,
  children
) => (
  as({
    ...props,
    style: () => ({
      '--frame-width': formatUnit($get(frameWidth)),
      '--gap': formatUnit($get(gap)),
      '--precision': $get(precision) ?? DEFAULT_SPAN_PRECISION,
      ...$get(style)
    })
  })(
    div({
      style: () => ({
        ...SPANNED_INNER_STYLE,
        ...$get(innerStyle)
      })
    })(
      ...children
    )
  )
))

export interface SpannedFrameProps extends FrameProps {
  /**
   * Style for the inner container element.
   */
  innerStyle?: StyleValue
}

const SPANNED_FRAME_STYLE: CSSProperties = {
  aspectRatio: 'var(--width) / var(--height)',
  width: '100%',
  height: '100%',
  position: 'relative',
  gridRow: 'span calc(var(--height) / var(--width) * var(--precision))'
}
const SPANNED_FRAME_INNER_STYLE: CSSProperties = {
  position: 'absolute',
  inset: 'calc(var(--gap, 0px) / 2)'
}

export const SpannedFrame = /* @__PURE__ */ polymorphic$((
  {
    as = div,
    width,
    height,
    style,
    innerStyle,
    ...props
  }: SpannedFrameProps,
  children
) => (
  as({
    ...props,
    style: () => ({
      '--width': $get(width),
      '--height': $get(height),
      ...SPANNED_FRAME_STYLE,
      ...$get(style)
    })
  })(
    div({
      style: () => ({
        ...SPANNED_FRAME_INNER_STYLE,
        ...$get(innerStyle)
      })
    })(
      ...children
    )
  )
))
