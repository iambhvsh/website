<script lang="ts">
  import { Loader, Shape } from '#lib/ui/index.ts';
  import type { ShapeName } from '#lib/utils/index.ts';
  import MusicNoteIcon from '~icons/material-symbols/music-note-rounded';

  interface Props {
    shape: ShapeName;
    loading: boolean;
    artworkSrc: string;
    fallbackArtworkUrl: string;
    artworkLoaded: boolean;
    onArtLoad: () => void;
    onArtFallback: (nextUrl: string) => void;
  }

  let {
    shape,
    loading,
    artworkSrc,
    fallbackArtworkUrl,
    artworkLoaded,
    onArtLoad,
    onArtFallback,
  }: Props = $props();
</script>

<div class="art-stage">
  <Shape {shape} spring={loading ? 'fast' : 'default'} spin={loading} masked class="art">
    {#if !artworkLoaded}
      {#if loading}
        <Loader size="lg" contained={false} />
      {:else}
        <span class="fallback-icon" aria-hidden="true">
          <MusicNoteIcon />
        </span>
      {/if}
    {/if}
    {#if artworkSrc}
      {#key artworkSrc}
        <img
          src={artworkSrc}
          alt="Album art"
          width="344"
          height="344"
          fetchpriority="high"
          decoding="async"
          referrerpolicy="no-referrer"
          class:visible={artworkLoaded}
          onload={onArtLoad}
          onerror={() => {
            if (fallbackArtworkUrl && artworkSrc !== fallbackArtworkUrl) {
              onArtFallback(fallbackArtworkUrl);
              return;
            }
            onArtFallback('');
          }}
        />
      {/key}
    {/if}
  </Shape>
</div>

<style>
  .art-stage {
    width: 100%;
    max-width: 400px;
    height: 400px;
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    justify-content: center;
    gap: 20px;
    padding: 0;
    background: transparent;
  }

  .art-stage :global(.art) {
    position: relative;
    width: 344px;
    height: 344px;
    flex: none;
    background: var(--pc);
    color: var(--onpc);
    cursor: pointer;
  }

  .art-stage img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    opacity: 0;
    transition: opacity 0.3s ease;
  }

  .art-stage img.visible {
    opacity: 1;
  }

  .fallback-icon :global(.ms-icon) {
    font-size: 72px;
  }

  @media (max-width: 860px) {
    .art-stage {
      max-width: 440px;
      margin: 0 auto;
      height: 264px;
      gap: 0;
      align-items: center;
    }

    .art-stage :global(.art) {
      width: 224px;
      height: 224px;
    }

    .fallback-icon :global(.ms-icon) {
      font-size: 56px;
    }
  }
</style>
