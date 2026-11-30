<script lang="ts">
  import { Shape, Wave } from '#lib/ui/index.ts';
  import type { ShapeName } from '#lib/utils/index.ts';
  import CloseIcon from '~icons/material-symbols/close-rounded';
  import MusicNoteIcon from '~icons/material-symbols/music-note-rounded';
  import PauseIcon from '~icons/material-symbols/pause-rounded';
  import PlayArrowIcon from '~icons/material-symbols/play-arrow-rounded';
  import SkipNextIcon from '~icons/material-symbols/skip-next-rounded';
  import SkipPreviousIcon from '~icons/material-symbols/skip-previous-rounded';

  interface Props {
    title: string;
    artist: string;
    artworkUrl: string;
    previewUrl: string;
    shape: ShapeName;
    playing: boolean;
    currentTime: number;
    duration: number;
    progress: number;
    audioEl?: HTMLAudioElement;
    onPlay: () => void;
    onPause: () => void;
    onEnded: () => void;
    onLoadedMetadata: () => void;
    onTimeUpdate: () => void;
    onToggle: () => void;
    onStep: (delta: number) => void;
    onSeek: (ratio: number) => void;
    onClose: () => void;
  }

  let {
    title,
    artist,
    artworkUrl,
    previewUrl,
    shape,
    playing,
    currentTime,
    duration,
    progress,
    audioEl = $bindable(undefined),
    onPlay,
    onPause,
    onEnded,
    onLoadedMetadata,
    onTimeUpdate,
    onToggle,
    onStep,
    onSeek,
    onClose,
  }: Props = $props();

  function formatTime(sec: number): string {
    if (!Number.isFinite(sec) || sec < 0) return '0:00';
    const whole = Math.floor(sec);
    return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, '0')}`;
  }
</script>

<audio
  bind:this={audioEl}
  src={previewUrl}
  preload="auto"
  onplay={onPlay}
  onpause={onPause}
  onended={onEnded}
  onloadedmetadata={onLoadedMetadata}
  ontimeupdate={onTimeUpdate}
></audio>

<div class="floating-pill" role="region" aria-label="Music player">
  <Shape {shape} spring="fast" spin={playing} masked class="player-shape">
    {#if artworkUrl}
      <img
        src={artworkUrl}
        alt="{title} cover"
        width="56"
        height="56"
        referrerpolicy="no-referrer"
        decoding="async"
      />
    {:else}
      <span class="art-fallback" aria-hidden="true"><MusicNoteIcon /></span>
    {/if}
  </Shape>

  <div class="player-head">
    <span class="player-title tm flex600">{title}</span>
    <span class="bm player-artist">{artist}</span>
  </div>

  <div class="player-wave">
    <span class="label player-time">{formatTime(currentTime)}</span>
    <Wave {progress} {playing} ariaLabel="Track preview progress" onseek={onSeek} />
    <span class="label player-time">{formatTime(duration)}</span>
  </div>

  <div class="player-controls">
    <button
      type="button"
      class="ctrl-btn prev-next"
      aria-label="Previous track"
      onclick={() => onStep(-1)}
    >
      <SkipPreviousIcon />
    </button>
    <button
      type="button"
      class="ctrl-btn play"
      class:playing
      aria-label={playing ? 'Pause' : 'Play'}
      onclick={onToggle}
    >
      {#if playing}<PauseIcon />{:else}<PlayArrowIcon />{/if}
    </button>
    <button
      type="button"
      class="ctrl-btn prev-next"
      aria-label="Next track"
      onclick={() => onStep(1)}
    >
      <SkipNextIcon />
    </button>
  </div>

  <button type="button" class="ctrl-btn close-btn" aria-label="Close player" onclick={onClose}>
    <CloseIcon />
  </button>
</div>

<style>
  .floating-pill {
    position: fixed;
    left: 50%;
    bottom: max(16px, env(safe-area-inset-bottom, 0px));
    transform: translateX(-50%);
    z-index: 90;
    width: min(calc(100vw - 24px), 780px);
    display: grid;
    grid-template-columns: auto minmax(0, 1fr) auto auto;
    grid-template-areas: 'art head controls close' 'art wave controls close';
    align-items: center;
    gap: 2px 14px;
    padding: 12px 14px 12px 12px;
    background: color-mix(in srgb, var(--sf2) 68%, transparent);
    -webkit-backdrop-filter: blur(24px) saturate(1.6);
    backdrop-filter: blur(24px) saturate(1.6);
    border-radius: var(--r-xl-inc);
    box-shadow:
      0 12px 32px rgba(0, 0, 0, 0.24),
      0 2px 8px rgba(0, 0, 0, 0.12);
    animation: pill-enter var(--dur-spring) var(--spring) both;
  }
  @keyframes pill-enter {
    from {
      opacity: 0;
      transform: translate(-50%, 24px) scale(0.96);
    }
    to {
      opacity: 1;
      transform: translate(-50%, 0) scale(1);
    }
  }
  .floating-pill :global(.player-shape) {
    grid-area: art;
    position: relative;
    width: 56px;
    height: 56px;
    flex: none;
    background: var(--pc);
    color: var(--onpc);
  }
  .floating-pill :global(.player-shape img) {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
  .art-fallback {
    display: grid;
    place-items: center;
    width: 100%;
    height: 100%;
  }
  .player-head {
    grid-area: head;
    display: flex;
    align-items: baseline;
    gap: 8px;
    min-width: 0;
  }
  .player-title {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .player-artist {
    color: var(--onv);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .player-wave {
    grid-area: wave;
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
  }
  .player-time {
    color: var(--onv);
    font-variant-numeric: tabular-nums;
    flex: none;
  }
  .player-controls {
    grid-area: controls;
    display: flex;
    align-items: center;
    gap: 6px;
  }
  .ctrl-btn {
    border: 0;
    display: grid;
    place-items: center;
    cursor: pointer;
    transition:
      border-radius var(--dur-spring-fast) var(--spring-fast),
      background-color var(--dur-short4) var(--ease-emphasized),
      color var(--dur-short4) var(--ease-emphasized);
  }
  .ctrl-btn.prev-next {
    width: 44px;
    height: 48px;
    border-radius: var(--r-pill-btn);
    background: var(--sc);
    color: var(--onsc);
  }
  .ctrl-btn.prev-next:hover {
    border-radius: var(--r-pill-hover);
  }
  .ctrl-btn.prev-next:active {
    border-radius: var(--r-md);
  }
  .ctrl-btn.play {
    width: 64px;
    height: 48px;
    border-radius: var(--r-pill-btn);
    background: var(--pc);
    color: var(--onpc);
  }
  .ctrl-btn.play:hover {
    border-radius: var(--r-pill-hover);
  }
  .ctrl-btn.play.playing {
    border-radius: var(--r-lg);
    background: var(--p);
    color: var(--onp);
  }
  .ctrl-btn.play:active {
    border-radius: var(--r-md);
  }
  .ctrl-btn.close-btn {
    grid-area: close;
    width: 38px;
    height: 38px;
    border-radius: 50%;
    background: transparent;
    color: var(--onv);
    margin-left: -6px;
  }
  .ctrl-btn.close-btn:hover {
    background: var(--sf3);
    color: var(--on);
  }
  @media (max-width: 640px) {
    .floating-pill {
      grid-template-columns: auto minmax(0, 1fr) auto;
      grid-template-areas: 'art head close' 'wave wave controls';
      padding: 10px 12px;
      gap: 8px 10px;
      border-radius: var(--r-xl);
    }
    .floating-pill :global(.player-shape) {
      width: 44px;
      height: 44px;
    }
    .player-head {
      flex-direction: column;
      gap: 0;
    }
    .ctrl-btn.close-btn {
      align-self: start;
      justify-self: end;
      margin-left: 0;
    }
    .ctrl-btn.prev-next {
      width: 38px;
      height: 40px;
    }
    .ctrl-btn.play {
      width: 52px;
      height: 40px;
    }
  }
</style>
