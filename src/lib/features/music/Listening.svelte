<script lang="ts">
  import { untrack } from 'svelte';
  import { Button, Icon, Scroll, Section } from '#lib/ui/index.ts';
  import type { NowPlayingTrack } from '#lib/types/index.ts';
  import LyricsIcon from '~icons/material-symbols/lyrics-rounded';
  import RefreshIcon from '~icons/material-symbols/refresh-rounded';
  import {
    clearMediaPosition,
    clearMediaSession,
    registerMediaHandlers,
    syncMediaMetadata,
    syncMediaPlaybackState,
    syncMediaPosition,
  } from '#lib/utils/index.ts';
  import { ARTWORK_SHAPES, LOADING_SHAPES } from '#lib/utils/index.ts';
  import { createListeningState } from '#lib/stores/listening.svelte.ts';
  import Artwork from './Artwork.svelte';
  import Lyrics from './Lyrics.svelte';
  import Player from './Player.svelte';

  let { snapshot }: { snapshot: { track: NowPlayingTrack; capturedAt: string } | null } = $props();
  const player = createListeningState();
  const FOCUS_COOLDOWN_MS = 10_000;

  let audioEl = $state<HTMLAudioElement | undefined>(undefined);
  let previewPlaying = $state(false);
  let currentTime = $state(0);
  let duration = $state(30);
  let artShapeIndex = $state(0);
  let loadShapeIndex = $state(0);

  const currentArtShape = $derived(
    player.loading
      ? LOADING_SHAPES[loadShapeIndex % LOADING_SHAPES.length]
      : ARTWORK_SHAPES[artShapeIndex % ARTWORK_SHAPES.length]
  );
  const previewProgress = $derived(
    duration > 0 ? Math.max(0, Math.min(1, currentTime / duration)) : 0
  );
  const displayTrack = $derived(player.track ?? snapshot?.track);
  const titleText = $derived(displayTrack?.name ?? 'Music');
  const appleMusicUrl = $derived(
    player.appleMusicUrl ||
      (displayTrack
        ? `https://music.apple.com/in/search?term=${encodeURIComponent(`${displayTrack.name} ${displayTrack.artist}`)}`
        : 'https://music.apple.com/')
  );
  const lyricsOpen = $derived(player.lyricsEnabled && Boolean(player.track));

  function resetAudio() {
    if (audioEl) {
      audioEl.pause();
      audioEl.currentTime = 0;
    }
    previewPlaying = false;
    currentTime = 0;
    duration = 30;
    clearMediaPosition();
    syncMediaPlaybackState(false, player.previewUrl);
  }

  async function togglePreview() {
    if (!audioEl || !player.previewUrl) return;
    if (previewPlaying) {
      audioEl.pause();
      return;
    }
    try {
      await audioEl.play();
    } catch {
      previewPlaying = false;
    }
  }

  function seekPreview(ratio: number) {
    if (!audioEl || !duration) return;
    const next = Math.max(0, Math.min(duration, ratio * duration));
    audioEl.currentTime = next;
    currentTime = next;
    syncMediaPosition(audioEl, duration, currentTime);
  }

  $effect(() => {
    const onWake = () => {
      if (typeof document !== 'undefined' && document.hidden) {
        player.clearPollTimer();
        return;
      }
      if (Date.now() - player.lastFetchAt >= FOCUS_COOLDOWN_MS)
        void player.loadTrack({ silent: true, onBeforeReset: resetAudio });
      else player.schedulePoll();
    };
    untrack(() => void player.loadTrack({ onBeforeReset: resetAudio }));
    document.addEventListener('visibilitychange', onWake);
    window.addEventListener('online', onWake);
    return () => {
      document.removeEventListener('visibilitychange', onWake);
      window.removeEventListener('online', onWake);
      player.destroy();
      audioEl?.pause();
      clearMediaSession();
    };
  });

  $effect(() => {
    if (!player.track || !player.previewUrl) {
      clearMediaSession();
      return;
    }
    syncMediaMetadata(player.track, player.artworkSrc, player.previewUrl);
    registerMediaHandlers({
      getAudio: () => audioEl,
      getDuration: () => duration,
      setCurrentTime: (t) => (currentTime = t),
      onStop: () => {
        resetAudio();
        clearMediaPosition();
        syncMediaPlaybackState(false, player.previewUrl);
      },
    });
  });

  $effect(() => {
    syncMediaPlaybackState(previewPlaying, player.previewUrl);
  });
  $effect(() => {
    if (!previewPlaying) return;
    let rafId = 0;
    const syncTime = () => {
      if (audioEl) currentTime = audioEl.currentTime;
      rafId = requestAnimationFrame(syncTime);
    };
    rafId = requestAnimationFrame(syncTime);
    return () => cancelAnimationFrame(rafId);
  });
  $effect(() => {
    if (!player.loading) return;
    const timer = setInterval(
      () => (loadShapeIndex = (loadShapeIndex + 1) % LOADING_SHAPES.length),
      650
    );
    return () => clearInterval(timer);
  });
  $effect(() => {
    if (player.loading || (!player.track?.isLive && !previewPlaying)) return;
    const timer = setInterval(
      () => (artShapeIndex = (artShapeIndex + 1) % ARTWORK_SHAPES.length),
      2600
    );
    return () => clearInterval(timer);
  });
</script>

<Section id="now">
  <div class="subpage-hero music-hero">
    <div class="hero-left">
      <div class="subpage-head" aria-live="polite" aria-atomic="true">
        <span class="label eyebrow">{displayTrack ? 'Now Playing' : 'Listening'}</span>
        <h1 class="hero music-title">{titleText}</h1>
        <p class="tl music-sub">
          {displayTrack?.artist ||
            'My listening activity, favorite artists, and curated playlists.'}
        </p>
        {#if !player.track && snapshot}
          <p class="bs music-sub">
            Last.fm snapshot from
            <time datetime={snapshot.capturedAt}>{snapshot.capturedAt.slice(0, 10)}</time>
          </p>
        {/if}
        {#if player.failed}
          <p class="bs music-sub">Live listening is temporarily unavailable.</p>
        {/if}
      </div>
      <Player
        bind:audioEl
        previewUrl={player.previewUrl}
        {previewPlaying}
        {currentTime}
        {duration}
        {previewProgress}
        onPlay={() => {
          previewPlaying = true;
          syncMediaMetadata(player.track, player.artworkSrc, player.previewUrl);
          syncMediaPlaybackState(true, player.previewUrl);
          syncMediaPosition(audioEl, duration, currentTime);
        }}
        onPause={() => {
          previewPlaying = false;
          syncMediaPlaybackState(false, player.previewUrl);
          syncMediaPosition(audioEl, duration, currentTime);
        }}
        onEnded={() => {
          previewPlaying = false;
          currentTime = 0;
          syncMediaPlaybackState(false, player.previewUrl);
          clearMediaPosition();
        }}
        onLoadedMetadata={() => {
          if (audioEl?.duration && Number.isFinite(audioEl.duration)) duration = audioEl.duration;
          syncMediaPosition(audioEl, duration, currentTime);
        }}
        onTimeUpdate={() => {
          if (audioEl && !previewPlaying) currentTime = audioEl.currentTime;
        }}
        onError={() => {
          previewPlaying = false;
          player.previewUrl = '';
        }}
        onTogglePreview={togglePreview}
        onSeek={seekPreview}
      />
      <div class="row acts">
        <Button href={appleMusicUrl} external>
          {#snippet icon()}<Icon name="apple" />{/snippet}Open on Apple Music
        </Button>
        <Button
          variant={player.lyricsEnabled ? 'filled' : 'tonal'}
          ariaPressed={player.lyricsEnabled}
          onclick={player.toggleLyrics}
        >
          {#snippet icon()}<LyricsIcon />{/snippet}Lyrics
        </Button>
        <Button
          variant="tonal"
          iconOnly
          spinning={player.loading}
          ariaLabel="Refresh"
          onclick={() => void player.loadTrack({ onBeforeReset: resetAudio })}
        >
          {#snippet icon()}<RefreshIcon />{/snippet}
        </Button>
      </div>
    </div>
    <div
      class="hero-visual"
      class:lyrics-active={lyricsOpen}
      onpointerenter={() => {
        if (!lyricsOpen) artShapeIndex = (artShapeIndex + 1) % ARTWORK_SHAPES.length;
      }}
      role="presentation"
    >
      {#if lyricsOpen}
        <Lyrics
          lyrics={player.lyrics}
          lyricsLoading={player.lyricsLoading}
          lyricsReady={player.lyricsReady}
          lyricsError={player.lyricsError}
        />
      {:else}
        <Artwork
          shape={currentArtShape}
          loading={player.loading}
          artworkSrc={player.artworkSrc}
          fallbackArtworkUrl={player.fallbackArtworkUrl}
          artworkLoaded={player.artworkLoaded}
          onArtLoad={() => (player.artworkLoaded = true)}
          onArtFallback={(next) => {
            player.artworkSrc = next;
            player.artworkLoaded = false;
          }}
        />
      {/if}
    </div>
    <div class="hero-scroll"><Scroll href="#artists" label="Artists & favorites" /></div>
  </div>
</Section>

<style>
  :global(#now.page-section) {
    padding-top: 0 !important;
  }
  .music-hero .subpage-head {
    min-height: 172px;
  }
  .music-title {
    font-size: clamp(38px, 6vw, 68px);
    line-height: 1.08;
    letter-spacing: -0.025em;
    padding-bottom: 0.06em;
    overflow-wrap: anywhere;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
  .music-sub {
    color: var(--onv);
    max-width: 44ch;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
  @media (max-width: 860px) {
    .music-hero .subpage-head {
      min-height: 148px;
    }
    .acts {
      justify-content: center;
    }
  }
  @media (max-width: 640px) {
    .acts {
      flex-wrap: wrap;
      gap: 8px;
    }
    .acts :global(.btn) {
      height: 42px;
      padding: 0 14px;
      gap: 6px;
      font-size: 13px;
      white-space: nowrap;
    }
    .acts :global(.btn.icon-btn) {
      width: 42px;
      height: 42px;
      padding: 0;
      flex: none;
    }
  }
</style>
