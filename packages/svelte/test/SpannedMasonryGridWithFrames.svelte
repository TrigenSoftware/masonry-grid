<script lang="ts">
  import SpannedMasonryGrid from '../src/SpannedMasonryGrid.svelte'
  import SpannedFrame from '../src/SpannedFrame.svelte'

  let {
    frameWidth,
    gap
  }: {
    frameWidth?: number
    gap?: number
  } = $props()
</script>

<SpannedMasonryGrid {frameWidth} {gap}>
  <SpannedFrame width={1} height={1}>
    <b>Item 1</b>
  </SpannedFrame>
</SpannedMasonryGrid>
