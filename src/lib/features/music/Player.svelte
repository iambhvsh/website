<script lang="ts">
  import { Wave } from '#lib/ui/index.ts';
  import PauseIcon from '~icons/material-symbols/pause-rounded';
  import PlayArrowIcon from '~icons/material-symbols/play-arrow-rounded';

  interface Props {
    previewUrl: string;
    previewPlaying: boolean;
    currentTime: number;
    duration: number;
    previewProgress: number;
    audioEl?: HTMLAudioElement;
    onPlay: () => void;
    onPause: () => void;
    onEnded: () => void;
    onLoadedMetadata: () => void;
    onTimeUpdate: () => void;
    onError: () => void;
    onTogglePreview: () => void;
    onSeek: (ratio: number) => void;
  }

  let {
    previewUrl,
    previewPlaying,
    currentTime,
    duration,
    previewProgress,
    audioEl = $bindable(undefined),
    onPlay,
    onPause,
    onEnded,
    onLoadedMetadata,
    onTimeUpdate,
    onError,
    onTogglePreview,
    onSeek,
  }: Props = $props();

  function formatClock(seconds: number): string {
    const safe = Math.max(0, Math.floor(seconds));
    const mins = Math.floor(safe / 60);
    const secs = safe % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  }
</script>

<div class="player-slot">
  {#if previewUrl}
    <audio
      bind:this={audioEl}
      src={previewUrl}
      preload="none"
      onplay={onPlay}
      onpause={onPause}
      onended={onEnded}
      onloadedmetadata={onLoadedMetadata}
      ontimeupdate={onTimeUpdate}
      onerror={onError}
    ></audio>

    <div class="player-card surface-morph">
      <div class="player">
        <button
          type="button"
          class="exp-play"
          class:playing={previewPlaying}
          aria-label={previewPlaying ? 'Pause preview' : 'Play 30s preview'}
          onclick={onTogglePreview}
        >
          {#if previewPlaying}
            <PauseIcon />
          {:else}
            <PlayArrowIcon />
          {/if}
        </button>

        <div class="wave-wrap">
          <span class="label time">{formatClock(currentTime)}</span>
          <Wave
            progress={previewProgress}
            playing={previewPlaying}
            ariaLabel="Song preview progress"
            onseek={onSeek}
          />
          <span class="label time">{formatClock(duration)}</span>
        </div>
      </div>
    </div>
  {/if}
</div>

<style>
  .player-slot {
    width: 100%;
    max-width: 500px;
    min-height: 72px;
    display: flex;
    align-items: center;
  }

  .player-card {
    width: 100%;
    max-width: 500px;
    padding: 12px 16px;
    background: var(--sf);
    border-radius: var(--r-card);
  }

  .player {
    display: flex;
    align-items: center;
    gap: 14px;
  }

  .exp-play {
    width: 64px;
    height: 48px;
    flex: none;
    border: 0;
    border-radius: var(--r-pill-btn);
    display: grid;
    place-items: center;
    cursor: pointer;
    background: var(--pc);
    color: var(--onpc);
    transition:
      width var(--dur-spring-fast) var(--spring-fast),
      border-radius var(--dur-spring-fast) var(--spring-fast),
      background-color var(--dur-short4) var(--ease-emphasized),
      color var(--dur-short4) var(--ease-emphasized);
  }

  .exp-play:hover {
    width: 70px;
    border-radius: var(--r-pill-hover);
  }

  .exp-play.playing {
    width: 70px;
    border-radius: var(--r-lg);
    background: var(--p);
    color: var(--onp);
  }

  .exp-play:active {
    width: 74px;
    border-radius: var(--r-md);
  }

  .exp-play :global(.ms-icon) {
    font-size: 26px;
  }

  .wave-wrap {
    flex: 1;
    min-width: 0;
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .time {
    color: var(--onv);
    font-variant-numeric: tabular-nums;
    flex: none;
  }

  @media (max-width: 860px) {
    .player-slot,
    .player-card {
      max-width: 440px;
    }
  }
</style>
