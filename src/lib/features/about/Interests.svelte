<script lang="ts">
  import { Badge, Section } from '#lib/ui/index.ts';
  import { INTERESTS } from '#lib/data/interests.ts';
  import { getBadgeShape, getTone, type ShapeName } from '#lib/utils/index.ts';

  let hoveredIndex = $state<number | null>(null);
  let hoverCount = $state(0);

  const getShape = (index: number): ShapeName => getBadgeShape(index, hoveredIndex, hoverCount, 1);
</script>

<Section id="interests" title="Interests">
  <div class="int">
    {#each INTERESTS as interest, i (interest.label)}
      {@const IconComponent = interest.icon}
      {#if interest.href}
        <a
          href={interest.href}
          class="interest-pill link"
          onpointerenter={() => {
            hoveredIndex = i;
            hoverCount += 1;
          }}
          onpointerleave={() => {
            hoveredIndex = null;
          }}
        >
          <Badge shape={getShape(i)} tone={getTone(i)} spring="fast">
            <IconComponent />
          </Badge>
          <span class="tm flex600">{interest.label}</span>
        </a>
      {:else}
        <div
          class="interest-pill"
          role="presentation"
          onpointerenter={() => {
            hoveredIndex = i;
            hoverCount += 1;
          }}
          onpointerleave={() => {
            hoveredIndex = null;
          }}
        >
          <Badge shape={getShape(i)} tone={getTone(i)} spring="fast">
            <IconComponent />
          </Badge>
          <span class="tm flex600">{interest.label}</span>
        </div>
      {/if}
    {/each}
  </div>
</Section>

<style>
  .int {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
  }

  .interest-pill {
    display: inline-flex;
    align-items: center;
    gap: 12px;
    padding: 6px 18px 6px 6px;
    border-radius: var(--r-full);
    background: var(--sf);
    color: var(--on);
    text-decoration: none;
    transition:
      background-color var(--dur-med2) var(--ease-emphasized),
      border-radius var(--dur-spring-fast) var(--spring-fast);
  }

  .interest-pill:hover {
    background: var(--sf2);
  }

  .interest-pill.link:active {
    border-radius: var(--r-lg);
  }

  .interest-pill :global(.badge.morph-shape) {
    width: 44px;
    height: 44px;
  }

  .interest-pill :global(.badge.morph-shape .ms-icon) {
    font-size: 20px;
  }
</style>
