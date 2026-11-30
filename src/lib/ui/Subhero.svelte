<script lang="ts">
  import type { Component, Snippet } from 'svelte';
  import { getBadgeShape, HERO_SHAPE_CYCLE } from '#lib/utils/index.ts';
  import Badge from './Badge.svelte';
  import Scroll from './Scroll.svelte';
  import Shape from './Shape.svelte';

  export interface SubheroChip {
    label: string;
    value: string;
    icon: Component;
    onclick?: () => void;
  }

  interface Props {
    eyebrow: string;
    title: string;
    subtitle: string;
    chips?: readonly SubheroChip[];
    icon?: Component;
    initialShape?: number;
    visual?: Snippet;
    scrollHref: string;
    scrollLabel: string;
    class?: string;
  }

  let {
    eyebrow,
    title,
    subtitle,
    chips = [],
    icon,
    initialShape = 0,
    visual,
    scrollHref,
    scrollLabel,
    class: className = '',
  }: Props = $props();

  let hovered = $state<number | null>(null);
  let hoverCount = $state(0);
  let shapeIndex = $state(0);

  $effect.pre(() => {
    shapeIndex = initialShape;
  });

  function enterChip(index: number) {
    hovered = index;
    hoverCount += 1;
  }

  function leaveChip() {
    hovered = null;
  }

  function cycleHeroShape() {
    shapeIndex = (shapeIndex + 1) % HERO_SHAPE_CYCLE.length;
  }
</script>

<div class="subpage-hero {className}">
  <div class="hero-left">
    <div class="subpage-head">
      <span class="label eyebrow">{eyebrow}</span>
      <h1 class="hero subpage-title">{title}</h1>
      <p class="bm subpage-sub">{subtitle}</p>
    </div>

    {#if chips.length > 0}
      <div class="chips-row">
        {#each chips as chip, i (chip.label)}
          {@const ChipIcon = chip.icon}
          {#if chip.onclick}
            <button
              type="button"
              class="info-chip"
              onpointerenter={() => enterChip(i)}
              onpointerleave={leaveChip}
              onclick={chip.onclick}
            >
              <Badge shape={getBadgeShape(i, hovered, hoverCount)} tone="primary" spring="fast">
                <ChipIcon />
              </Badge>
              <div class="chip-meta">
                <span class="label chip-label">{chip.label}</span>
                <span class="tm flex600">{chip.value}</span>
              </div>
            </button>
          {:else}
            <div
              class="info-chip"
              role="presentation"
              onpointerenter={() => enterChip(i)}
              onpointerleave={leaveChip}
            >
              <Badge shape={getBadgeShape(i, hovered, hoverCount)} tone="primary" spring="fast">
                <ChipIcon />
              </Badge>
              <div class="chip-meta">
                <span class="label chip-label">{chip.label}</span>
                <span class="tm flex600">{chip.value}</span>
              </div>
            </div>
          {/if}
        {/each}
      </div>
    {/if}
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
