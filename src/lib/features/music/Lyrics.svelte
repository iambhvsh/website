<script lang="ts">
  import { Loader } from '#lib/ui/index.ts';
  import type { TrackLyrics } from '#lib/types/index.ts';

  interface Props {
    lyrics: TrackLyrics | null;
    lyricsLoading: boolean;
    lyricsReady: boolean;
    lyricsError: string;
  }

  let { lyrics, lyricsLoading, lyricsReady, lyricsError }: Props = $props();
</script>

<div class="lyrics-card surface-morph">
  <div class="lyrics-head">
    <span class="label lyrics-eyebrow">Lyrics</span>
  </div>
  {#if lyricsLoading && !lyricsReady}
    <div class="lyrics-loading">
      <Loader size="sm" label="Loading lyrics…" />
    </div>
  {:else if lyricsError}
    <p class="bs sub lyrics-state">{lyricsError}</p>
  {:else if lyrics && lyrics.lines.length > 0}
    <div class="lyrics-lines">
      {#each lyrics.lines as line}
        <p>{line}</p>
      {/each}
    </div>
  {:else}
    <p class="bs sub lyrics-state">No lyrics found.</p>
  {/if}
</div>

<style>
  .lyrics-card {
    width: 100%;
    max-width: 400px;
    height: 400px;
    display: flex;
    flex-direction: column;
    padding: 24px;
    background: var(--sf);
    color: var(--on);
    border-radius: var(--r-xl);
  }

  .lyrics-card .sub {
    opacity: 0.85;
  }

  .lyrics-head {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    justify-content: space-between;
    gap: 8px;
    margin-bottom: 14px;
    flex: none;
  }

  .lyrics-eyebrow {
    color: var(--p);
  }

  .lyrics-lines {
    flex: 1;
    min-height: 0;
    overflow-y: auto;
    display: flex;
    flex-direction: column;
    gap: 8px;
    padding-right: 8px;
  }

  .lyrics-lines p {
    margin: 0;
    font-size: 15px;
    line-height: 1.55;
  }

  .lyrics-state {
    margin: 0;
  }

  .lyrics-loading {
    flex: 1;
    display: grid;
    place-items: center;
  }

  @media (max-width: 860px) {
    .lyrics-card {
      width: 100%;
      max-width: 440px;
      margin: 0 auto;
      height: 264px;
      padding: 24px 20px;
      border-radius: var(--r-xl-inc);
      text-align: center;
      align-items: center;
    }

    .lyrics-head {
      justify-content: center;
    }

    .lyrics-lines {
      width: 100%;
      align-items: center;
      padding-right: 0;
    }
  }
</style>
