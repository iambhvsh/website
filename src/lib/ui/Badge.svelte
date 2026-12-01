<script lang="ts">
  import type { Snippet } from 'svelte';
  import Shape from './Shape.svelte';
  import type { ShapeName, SpringPreset } from '#lib/utils/index.ts';

  interface Props {
    shape: ShapeName;
    spring?: SpringPreset;
    children?: Snippet;
  }

  let { shape, spring = 'fast', children }: Props = $props();
</script>

<Shape {shape} {spring} ariaHidden class="badge flex600">
  {@render children?.()}
</Shape>
