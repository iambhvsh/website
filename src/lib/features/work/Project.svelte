<script lang="ts">
  import { Badge, Card, Item } from '#lib/ui/index.ts';
  import type { Project } from '#lib/types/index.ts';
  import ArrowOutwardIcon from '~icons/material-symbols/arrow-outward-rounded';
  import { getBadgeShape, getTone } from '#lib/utils/index.ts';

  interface Props {
    project: Project;
    index: number;
    variant?: 'card' | 'list';
  }

  let { project, index, variant = 'card' }: Props = $props();

  const tone = $derived(getTone(index));
  const stageTone = $derived(`stage-${tone}`);
  const initial = $derived(project.name.replace('@iambhvsh/', '')[0]);

  let hovered = $state(false);
  let hoverCount = $state(0);

  const displayedShape = $derived(getBadgeShape(index, hovered ? index : null, hoverCount));

  function handlePointerEnter() {
    hovered = true;
    hoverCount += 1;
  }

  function handlePointerLeave() {
    hovered = false;
  }
</script>

{#if variant === 'list'}
  <Item
    href={project.url}
    external
    overline={project.tag}
    headline={project.name}
    supporting={project.description}
    meta={project.stack}
    onpointerenter={handlePointerEnter}
    onpointerleave={handlePointerLeave}
  >
    {#snippet leading()}
      <Badge shape={displayedShape} {tone} spring="fast">
        {initial}
      </Badge>
    {/snippet}
    {#snippet trailing()}
      <ArrowOutwardIcon />
    {/snippet}
  </Item>
{:else}
  <Card compact href={project.url} external class="setup-card">
    <div class="project-stage {stageTone}">
      <span class="project-mark hero" aria-hidden="true">{initial}</span>
    </div>

    <div class="project-meta">
      <div class="project-top">
        <span class="label project-cat">{project.tag}</span>
        <ArrowOutwardIcon class="ext-icon" aria-hidden="true" />
      </div>
      <h3 class="tl flex600">{project.name}</h3>
      <p class="bm project-desc">{project.description}</p>
      <span class="label project-stack">{project.stack}</span>
    </div>
  </Card>
{/if}

<style>
  :global(.card.setup-card) {
    padding: 12px;
    gap: 14px;
  }

  .project-stage {
    width: 100%;
    height: 124px;
    border-radius: var(--r-lg);
    display: grid;
    place-items: center;
    overflow: hidden;
  }

  .project-stage.stage-primary {
    background: var(--pc);
    color: var(--onpc);
  }

  .project-stage.stage-secondary {
    background: var(--sc);
    color: var(--onsc);
  }

  .project-stage.stage-tertiary {
    background: var(--tc);
    color: var(--ontc);
  }

  .project-mark {
    font-size: 40px;
    line-height: 1;
    text-transform: uppercase;
  }

  .project-meta {
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 0 8px 8px;
  }

  .project-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }

  .project-cat {
    display: inline-flex;
    align-items: center;
    padding: 3px 10px;
    border-radius: var(--r-full);
    background: var(--sf2);
    color: var(--onv);
  }

  :global(.card.setup-card .ext-icon) {
    color: var(--onv);
    font-size: 18px;
    flex: none;
    transition: color var(--dur-short4) var(--ease-emphasized);
  }

  :global(.card.setup-card:hover .ext-icon) {
    color: var(--p);
  }

  .project-desc {
    color: var(--onv);
  }

  .project-stack {
    color: var(--p);
    margin-top: 2px;
  }

  @media (max-width: 640px) {
    .project-stage {
      height: 96px;
    }
  }
</style>
