<script lang="ts">
  import { Card, Badge } from '#lib/ui/index.ts';
  import type { DeviceItem } from '#lib/types/index.ts';
  import { getBadgeShape, getTone } from '#lib/utils/index.ts';
  import ArrowForwardIcon from '~icons/material-symbols/arrow-forward-rounded';

  interface Props {
    device: DeviceItem;
    index: number;
  }

  let { device, index }: Props = $props();

  const IconComponent = $derived(device.icon);
  const tone = $derived(getTone(index));

  let hovered = $state(false);
  let hoverCount = $state(0);
  const displayedShape = $derived(getBadgeShape(index, hovered ? index : null, hoverCount, 2));

  function handlePointerEnter() {
    hovered = true;
    hoverCount += 1;
  }

  function handlePointerLeave() {
    hovered = false;
  }
</script>

<Card
  compact
  href={device.href}
  onpointerenter={handlePointerEnter}
  onpointerleave={handlePointerLeave}
>
  <div class="dev-top">
    <Badge shape={displayedShape} {tone} spring="fast">
      <IconComponent />
    </Badge>
    {#if device.href}
      <span class="dev-link label" aria-hidden="true">
        Setup
        <ArrowForwardIcon />
      </span>
    {/if}
  </div>
  <h3 class="tl flex600">{device.name}</h3>
  <p class="bm desc">{device.description}</p>
</Card>

<style>
  .dev-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
  }

  .dev-link {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: 6px 12px;
    border-radius: var(--r-full);
    background: var(--sf2);
    color: var(--p);
    transition: border-radius var(--dur-spring-fast) var(--spring-fast);
  }

  .dev-link :global(.ms-icon) {
    font-size: 16px;
  }

  .desc {
    color: var(--onv);
  }
</style>
