<script lang="ts">
  import { BalancedMasonryGrid as VanillaBalancedMasonryGrid } from '@masonry-grid/vanilla'
  import type { MasonryGridProps } from './types.js'
  import BaseMasonryGrid from './BaseMasonryGrid.svelte'

  interface Props extends MasonryGridProps {}

  let props: Props = $props()
</script>

<BaseMasonryGrid
  type={VanillaBalancedMasonryGrid}
  {...props}
/>
