<script lang="ts">
  import type { Component, Snippet } from 'svelte';
  import { HERO_SHAPE_CYCLE } from '#lib/utils/index.ts';
  import Scroll from './Scroll.svelte';
  import Shape from './Shape.svelte';

  interface Props {
    title: string;
    subtitle: string;
    icon?: Component;
    initialShape?: number;
    visual?: Snippet;
    scrollHref: string;
    scrollLabel: string;
    class?: string;
  }

  let {
    title,
    subtitle,
    icon,
    initialShape = 0,
    visual,
    scrollHref,
    scrollLabel,
    class: className = '',
  }: Props = $props();

  let shapeIndex = $state(0);

  $effect.pre(() => {
    shapeIndex = initialShape;
  });

  function cycleHeroShape() {
    shapeIndex = (shapeIndex + 1) % HERO_SHAPE_CYCLE.length;
  }
</script>

<div class="subpage-hero {className}">
  <div class="hero-left">
    <div class="subpage-head">
      <h1 class="hero subpage-title">{title}</h1>
      <p class="bm subpage-sub">{subtitle}</p>
    </div>
  </div>

  {#if visual}
    <div class="hero-visual">
      {@render visual()}
    </div>
  {:else if icon}
    {@const VisualIcon = icon}
    <div
      class="hero-visual"
      role="presentation"
      onpointerenter={cycleHeroShape}
      onclick={cycleHeroShape}
    >
      <Shape
        shape={HERO_SHAPE_CYCLE[shapeIndex % HERO_SHAPE_CYCLE.length]}
        spring="default"
        class="visual-shape"
      >
        <span class="visual-icon" aria-hidden="true">
          <VisualIcon />
        </span>
      </Shape>
    </div>
  {/if}

  <div class="hero-scroll">
    <Scroll href={scrollHref} label={scrollLabel} />
  </div>
</div>
