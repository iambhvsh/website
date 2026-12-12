<script lang="ts">
  import type { DetailItem } from '#lib/types/index.ts';

  let { items }: { items: readonly DetailItem[] } = $props();
</script>

<dl class="details">
  {#each items as { label, value } (label)}
    <div class="detail">
      <dt class="label">{label}</dt>
      <dd class="tl flex600">{value}</dd>
    </div>
  {/each}
</dl>

<style>
  .details {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 9rem), 1fr));
    gap: 24px clamp(16px, 3vw, 32px);
  }

  .detail {
    display: grid;
    align-content: start;
    gap: 4px;
  }

  dt {
    color: var(--onv);
  }

  dd {
    overflow-wrap: anywhere;
  }
</style>
