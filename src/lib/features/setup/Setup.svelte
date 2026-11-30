<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { SetupApp, SpecItem } from '#lib/types/index.ts';
  import { Card, Section, Subhero } from '#lib/ui/index.ts';
  import ArrowOutwardIcon from '~icons/material-symbols/arrow-outward-rounded';

  interface Props {
    id: 'mac' | 'phone';
    title: string;
    subtitle: string;
    specs: readonly SpecItem[];
    appsTitle: string;
    apps: readonly SetupApp[];
    illustration?: Snippet;
  }

  let { id, title, subtitle, specs, appsTitle, apps, illustration }: Props = $props();

  const bannerSizes =
    'auto, (width < 576px) calc(100vw - 64px), (width < 852px) calc(50vw - 52px), (width < 1100px) calc((100vw - 144px) / 3), 319px';

  function getStageTone(index: number): string {
    return ['stage-primary', 'stage-secondary', 'stage-tertiary'][index % 3];
  }
</script>

<Section {id} class="setup-page">
  <Subhero
    eyebrow={id === 'mac' ? 'Workstation' : 'Daily driver'}
    {title}
    {subtitle}
    chips={specs}
    visual={illustration}
    scrollHref="#apps"
    scrollLabel={appsTitle}
  />

  <div id="apps" class="apps-section">
    <h2 class="headline apps-heading">{appsTitle}</h2>
    <div class="masonry">
      {#each apps as app, i (app.name)}
        {@const IconComponent = app.icon}
        <div class="masonry-item">
          <Card compact href={app.url} external={Boolean(app.url)} class="setup-card">
            {#if app.image && app.imageKind === 'banner'}
              <div class="app-banner">
                <img
                  src={app.image}
                  srcset={app.imageSrcset}
                  sizes={app.imageSrcset ? bannerSizes : undefined}
                  alt={app.name}
                  loading="lazy"
                  decoding="async"
                />
              </div>
            {:else if app.image}
              <div
                class="app-icon-stage {app.stageColor ? '' : getStageTone(i)}"
                style:background={app.stageColor
                  ? `color-mix(in srgb, ${app.stageColor} 28%, var(--sf2))`
                  : undefined}
              >
                <img
                  src={app.image}
                  alt="{app.name} icon"
                  width="68"
                  height="68"
                  class="app-thumb"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            {:else}
              <div class="app-icon-stage {getStageTone(i)}">
                <span class="app-icon" aria-hidden="true"><IconComponent /></span>
              </div>
            {/if}
            <div class="app-meta">
              <div class="app-top">
                <span class="label app-cat">{app.category}</span>
                {#if app.url}<ArrowOutwardIcon class="ext-icon" aria-hidden="true" />{/if}
              </div>
              <h3 class="tl flex600">{app.name}</h3>
              <p class="bm app-desc">{app.description}</p>
            </div>
          </Card>
        </div>
      {/each}
    </div>
  </div>
</Section>

<style>
  :global(.setup-page) {
    padding-top: 0 !important;
  }

  .apps-section {
    padding: 40px 0 32px;
  }

  .apps-heading {
    margin-bottom: 24px;
  }

  .app-banner {
    width: 100%;
    aspect-ratio: 16 / 9;
    max-height: 210px;
    border-radius: var(--r-lg);
    overflow: hidden;
    background: var(--sf2);
  }

  .app-banner img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }

  .app-icon-stage {
    width: 100%;
    height: 124px;
    border-radius: var(--r-lg);
    display: grid;
    place-items: center;
    overflow: hidden;
  }

  .app-icon-stage.stage-primary {
    background: var(--pc);
    color: var(--onpc);
  }

  .app-icon-stage.stage-secondary {
    background: var(--sc);
    color: var(--onsc);
  }

  .app-icon-stage.stage-tertiary {
    background: var(--tc);
    color: var(--ontc);
  }

  .app-thumb {
    width: 68px;
    height: 68px;
    border-radius: var(--r-lg);
    object-fit: contain;
    filter: drop-shadow(0 8px 16px rgba(0, 0, 0, 0.18));
  }

  .app-icon {
    display: grid;
    place-items: center;
  }

  .app-icon :global(.ms-icon) {
    font-size: 40px;
  }

  .app-meta {
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 0 8px 8px;
  }

  .app-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }

  .app-cat {
    display: inline-flex;
    align-items: center;
    padding: 3px 10px;
    border-radius: var(--r-full);
    background: var(--sf2);
    color: var(--onv);
  }

  :global(.ext-icon) {
    color: var(--onv);
    font-size: 18px;
    flex: none;
    transition: color var(--dur-short4) var(--ease-emphasized);
  }

  .masonry-item:hover :global(.ext-icon) {
    color: var(--p);
  }

  .app-desc {
    color: var(--onv);
  }

  @media (max-width: 640px) {
    .apps-section {
      padding: 28px 0 16px;
    }

    .app-banner img {
      max-height: 180px;
    }

    .app-icon-stage {
      height: 96px;
    }

    .app-thumb {
      width: 56px;
      height: 56px;
    }
  }
</style>
