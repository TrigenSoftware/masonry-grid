import type { BaseMasonryGrid } from '@masonry-grid/vanilla'
import {
  type Signalish,
  type WritableSignal,
  $get,
  signal
} from 'nanoviews/store'
import { effect$ } from 'nanoviews'

export interface MasonryGridConstructor {
  prototype: BaseMasonryGrid
  new (container: HTMLElement): BaseMasonryGrid
}

export interface MasonryGridHookProps {
  /**
   * The MasonryGrid constructor to use.
   */
  type: MasonryGridConstructor
  /**
   * If true, the MasonryGrid will not be initialized.
   */
  disabled?: Signalish<boolean | undefined>
}

/**
 * Hook to create a MasonryGrid on the element that the returned signal receives as a `ref`.
 * Call it while a view is built, in the render of a component.
 * @param params
 * @param params.type - The MasonryGrid constructor to use.
 * @param params.disabled - If true, the MasonryGrid will not be initialized.
 * @returns A signal to pass to the `ref` of the container element.
 */
export function useMasonryGrid({
  type: MasonryGrid,
  disabled
}: MasonryGridHookProps): WritableSignal<HTMLElement | null> {
  const $container = signal<HTMLElement | null>(null)

  effect$(() => {
    const container = $container()

    if (!container || $get(disabled)) {
      return
    }

    const masonryGrid = new MasonryGrid(container)

    return () => masonryGrid.destroy()
  })

  return $container
}
