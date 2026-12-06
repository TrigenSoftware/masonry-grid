<script lang="ts">
  import { RegularMasonryGrid as VanillaRegularMasonryGrid } from '@masonry-grid/vanilla'
  import type { MasonryGridProps } from './types.js'
  import BaseMasonryGrid from './BaseMasonryGrid.svelte'

  interface Props extends MasonryGridProps {}

  let props: Props = $props()
</script>

<BaseMasonryGrid
  type={VanillaRegularMasonryGrid}
  {...props}
/>
