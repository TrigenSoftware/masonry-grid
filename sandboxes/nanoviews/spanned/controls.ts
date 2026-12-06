import {
  type Accessor,
  type WritableSignal,
  computed,
  signal
} from 'nanoviews/store'
import {
  div,
  input,
  label,
  component$
} from 'nanoviews'

export type AspectRatio = [number, number]

export interface Item {
  width: number
  height: number
  backgroundColor: string
}

const aspectRatios: AspectRatio[] = [
  [1, 1],
  [2, 3],
  [3, 2],
  [16, 9],
  [9, 16],
  [4, 3],
  [3, 4]
]

function getRandomAspectRatio(prevAspectRatio?: AspectRatio): AspectRatio {
  const newAspectRatio =
    aspectRatios[Math.floor(Math.random() * aspectRatios.length)]

  if (newAspectRatio === prevAspectRatio) {
    return getRandomAspectRatio(prevAspectRatio)
  }

  return newAspectRatio
}

function getRandomColor() {
  return `hsl(${Math.floor(Math.random() * 360)}, 100%, 75%)`
}

export function createItems($itemsCount: Accessor<number>) {
  return computed(() => {
    let aspectRatio: AspectRatio | undefined

    return Array.from({
      length: $itemsCount()
    }, (): Item => {
      aspectRatio = getRandomAspectRatio(aspectRatio)

      return {
        width: aspectRatio[0],
        height: aspectRatio[1],
        backgroundColor: getRandomColor()
      }
    })
  })
}

export function createControls() {
  return {
    $itemsCount: signal('35'),
    $frameWidth: signal('200'),
    $gap: signal('10'),
    $containerWidth: signal('100'),
    $precision: signal('10')
  }
}

interface RangeProps {
  id: string
  label: string
  unit?: string
  min: number
  max: number
  step?: number
  $value: WritableSignal<string>
}

const Range = component$(({
  id,
  label: text,
  unit = '',
  min,
  max,
  step,
  $value
}: RangeProps) => (
  div({
    class: 'control-group'
  })(
    label({
      for: id
    })(
      text, ': ', $value, unit
    ),
    input({
      id,
      type: 'range',
      min,
      max,
      step,
      value: $value
    })
  )
))

type ControlsProps = ReturnType<typeof createControls>

export const Controls = component$(({
  $itemsCount,
  $frameWidth,
  $gap,
  $containerWidth,
  $precision
}: ControlsProps) => (
  div({
    class: 'controls'
  })(
    Range({
      id: 'itemsCount',
      label: 'Items Count',
      min: 3,
      max: 100,
      $value: $itemsCount
    }),
    Range({
      id: 'frameWidth',
      label: 'Frame Width',
      unit: 'px',
      min: 50,
      max: 300,
      $value: $frameWidth
    }),
    Range({
      id: 'gap',
      label: 'Gap',
      unit: 'px',
      min: 0,
      max: 40,
      $value: $gap
    }),
    Range({
      id: 'containerWidth',
      label: 'Container Width',
      unit: '%',
      min: 0,
      max: 100,
      $value: $containerWidth
    }),
    Range({
      id: 'precision',
      label: 'Precision',
      min: 10,
      max: 100,
      step: 10,
      $value: $precision
    })
  )
))
