<script lang="ts">
  import { Section, Shape } from '$lib/ui';
  import { FAVORITE_ARTISTS, MUSIC_CATEGORIES } from '$lib/data';
  import { fetchItunesMedia } from '$lib/api';
  import type { FavoriteTrack, ItunesMedia } from '$lib/types';
  import { ARTWORK_SHAPES, fetchArtistProfileImage, type ShapeName } from '$lib/utils';
  import MusicNoteIcon from '~icons/material-symbols/music-note-rounded';
  import PauseIcon from '~icons/material-symbols/pause-rounded';
  import PlayArrowIcon from '~icons/material-symbols/play-arrow-rounded';
  import Artists from './Artists.svelte';
  import Miniplayer from './Miniplayer.svelte';

  interface LoadedTrack extends FavoriteTrack {
    category: string;
    flatIndex: number;
    artworkUrl: string;
    previewUrl: string;
  }

  const initialTracks: LoadedTrack[] = MUSIC_CATEGORIES.flatMap((cat) =>
    cat.tracks.map((track) => ({
      ...track,
      category: cat.name,
      flatIndex: 0,
      artworkUrl: '',
      previewUrl: '',
    }))
  ).map((track, idx) => ({ ...track, flatIndex: idx }));

  let tracks = $state<LoadedTrack[]>(initialTracks);
  let artistAvatars = $state<Record<string, string>>({});
  let activeIndex = $state<number | null>(null);
  let hoveredIndex = $state<number | null>(null);
  let playing = $state(false);
  let currentTime = $state(0);
  let duration = $state(0);
  let audioEl = $state<HTMLAudioElement | undefined>(undefined);

  const activeTrack = $derived(activeIndex !== null ? tracks[activeIndex] : null);
  const progress = $derived(duration > 0 ? Math.min(1, currentTime / duration) : 0);
  const categorizedTracks = $derived(
    MUSIC_CATEGORIES.map((cat) => ({
      name: cat.name,
      tracks: tracks.filter((t) => t.category === cat.name),
    }))
  );

  function getArtistAvatar(name: string): string {
    return (
      artistAvatars[name] ??
      tracks.find((t) => t.category === name && t.artworkUrl)?.artworkUrl ??
      ''
    );
  }

  function getTrackShape(index: number): ShapeName {
    const offset = hoveredIndex === index || activeIndex === index ? 1 : 0;
    return ARTWORK_SHAPES[(index + offset) % ARTWORK_SHAPES.length];
  }

  function playTrack(index: number) {
    const track = tracks[index];
    if (!track?.previewUrl) return;
    if (activeIndex === index && audioEl) {
      if (playing) audioEl.pause();
      else void audioEl.play();
      return;
    }
    activeIndex = index;
    currentTime = 0;
    duration = 0;
    playing = true;
    window.requestAnimationFrame(() => {
      if (!audioEl) return;
      audioEl.currentTime = 0;
      void audioEl.play().catch(() => (playing = false));
    });
  }

  function stepTrack(delta: number) {
    if (activeIndex === null) return;
    const playable = tracks.map((t, i) => (t.previewUrl ? i : -1)).filter((i) => i !== -1);
    if (playable.length === 0) return;
    const pos = playable.indexOf(activeIndex);
    playTrack(playable[pos === -1 ? 0 : (pos + delta + playable.length) % playable.length]);
  }

  function closePlayer() {
    if (audioEl) {
      audioEl.pause();
      audioEl.currentTime = 0;
    }
    playing = false;
    activeIndex = null;
    currentTime = 0;
    duration = 0;
  }

  let categoriesEl = $state<HTMLElement | undefined>(undefined);
  const loadedCategories = new Set<string>();

  async function hydrateCategory(categoryName: string, signal: AbortSignal) {
    if (loadedCategories.has(categoryName)) return;
    loadedCategories.add(categoryName);
    const items = initialTracks.filter((t) => t.category === categoryName);
    for (let start = 0; start < items.length; start += 2) {
      if (signal.aborted) return;
      const batch = items.slice(start, start + 2);
      await Promise.all(
        batch.map(async (item) => {
          const media: ItunesMedia = await fetchItunesMedia(
            item.artist,
            item.title,
            item.album ?? '',
            signal,
            6000,
            item.itunesId
          );
          if (signal.aborted) return;
          tracks[item.flatIndex] = {
            ...tracks[item.flatIndex],
            artworkUrl: media.artworkUrl,
            previewUrl: media.previewUrl,
          };
        })
      );
      if (start + 2 < items.length && !signal.aborted) {
        await new Promise((r) => setTimeout(r, 450));
      }
    }
  }

  $effect(() => {
    const controller = new AbortController();
    void (async () => {
      const entries = await Promise.all(
        FAVORITE_ARTISTS.map(
          async (a) => [a.name, await fetchArtistProfileImage(a.name, controller.signal)] as const
        )
      );
      if (!controller.signal.aborted) artistAvatars = Object.fromEntries(entries);
    })();

    const root = categoriesEl;
    if (root && typeof IntersectionObserver !== 'undefined') {
      const io = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            const name = (entry.target as HTMLElement).dataset.category;
            if (name) {
              io.unobserve(entry.target);
              void hydrateCategory(name, controller.signal);
            }
          }
        },
        { rootMargin: '120px 0px' }
      );
      for (const el of root.querySelectorAll<HTMLElement>('[data-category]')) {
        io.observe(el);
      }
      return () => {
        io.disconnect();
        controller.abort();
        audioEl?.pause();
      };
    }

    if (MUSIC_CATEGORIES[0]) void hydrateCategory(MUSIC_CATEGORIES[0].name, controller.signal);
    return () => {
      controller.abort();
      audioEl?.pause();
    };
  });

  $effect(() => {
    if (!playing || !audioEl) return;
    let rafId = 0;
    const syncTime = () => {
      if (audioEl) currentTime = audioEl.currentTime;
      rafId = requestAnimationFrame(syncTime);
    };
    rafId = requestAnimationFrame(syncTime);
    return () => cancelAnimationFrame(rafId);
  });
</script>

<Artists getAvatar={getArtistAvatar} />

<Section id="favorites" title="Favorites">
  <div class="categories" bind:this={categoriesEl}>
    {#each categorizedTracks as category (category.name)}
      <div class="category" data-category={category.name}>
        <div class="category-head">
          <h3 class="tl flex600 category-title">{category.name}</h3>
          <span class="label category-count">{category.tracks.length}</span>
        </div>
        <div class="pill-list">
          {#each category.tracks as track (track.flatIndex)}
            {@const idx = track.flatIndex}
            {@const isCurrent = activeIndex === idx}
            {@const isPlaying = isCurrent && playing}
            <div
              class="track-pill"
              class:active={isCurrent}
              role="presentation"
              onpointerenter={() => (hoveredIndex = idx)}
              onpointerleave={() => (hoveredIndex = null)}
            >
              <Shape
                shape={getTrackShape(idx)}
                spring="fast"
                spin={isPlaying}
                masked
                class="pill-shape"
              >
                {#if track.artworkUrl}
                  <img
                    src={track.artworkUrl.replace('600x600bb', '160x160bb')}
                    alt="{track.title} by {track.artist}"
                    width="56"
                    height="56"
                    referrerpolicy="no-referrer"
                    loading="lazy"
                    decoding="async"
                  />
                {:else}
                  <span class="art-fallback" aria-hidden="true"><MusicNoteIcon /></span>
                {/if}
              </Shape>
              <div class="pill-meta">
                <span class="tm flex600 track-title">{track.title}</span>
                <span class="bm track-artist">{track.artist}</span>
              </div>
              {#if track.previewUrl}
                <button
                  type="button"
                  class="play-btn"
                  class:playing={isPlaying}
                  aria-label={isPlaying ? `Pause ${track.title}` : `Play ${track.title}`}
                  onclick={() => playTrack(idx)}
                >
                  {#if isPlaying}<PauseIcon />{:else}<PlayArrowIcon />{/if}
                </button>
              {:else}
                <span class="play-btn-placeholder" aria-hidden="true"></span>
              {/if}
            </div>
          {/each}
        </div>
      </div>
    {/each}
  </div>
</Section>

{#if activeTrack?.previewUrl}
  <Miniplayer
    bind:audioEl
    title={activeTrack.title}
    artist={activeTrack.artist}
    artworkUrl={activeTrack.artworkUrl}
    previewUrl={activeTrack.previewUrl}
    shape={getTrackShape(activeTrack.flatIndex)}
    {playing}
    {currentTime}
    {duration}
    {progress}
    onPlay={() => (playing = true)}
    onPause={() => (playing = false)}
    onEnded={() => stepTrack(1)}
    onLoadedMetadata={() => {
      if (audioEl) duration = audioEl.duration || 0;
    }}
    onTimeUpdate={() => {
      if (audioEl && !playing) currentTime = audioEl.currentTime;
    }}
    onToggle={() => activeIndex !== null && playTrack(activeIndex)}
    onStep={stepTrack}
    onSeek={(ratio) => {
      if (!audioEl || !duration) return;
      audioEl.currentTime = ratio * duration;
      currentTime = audioEl.currentTime;
    }}
    onClose={closePlayer}
  />
{/if}

<style>
  .categories {
    display: flex;
    flex-direction: column;
    gap: 36px;
  }
  .category-head {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 14px;
  }
  .category-title {
    color: var(--p);
  }
  .category-count {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 28px;
    height: 24px;
    padding: 0 9px;
    border-radius: var(--r-full);
    background: var(--sf2);
    color: var(--onv);
  }
  .pill-list {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 4px;
  }
  .track-pill {
    display: flex;
    align-items: center;
    gap: 14px;
    width: 100%;
    min-width: 0;
    padding: 10px 14px 10px 10px;
    border-radius: var(--r-sm);
    background: var(--sf);
    transition:
      background-color var(--dur-med2) var(--ease-emphasized),
      border-radius var(--dur-spring-fast) var(--spring-fast);
  }
  .track-pill:where(:first-child) {
    border-top-left-radius: var(--r-xl);
  }
  .track-pill:where(:nth-child(2)) {
    border-top-right-radius: var(--r-xl);
  }
  .track-pill:where(:last-child) {
    border-bottom-right-radius: var(--r-xl);
  }
  .track-pill:where(:nth-last-child(2):nth-child(odd), :last-child:nth-child(odd)) {
    border-bottom-left-radius: var(--r-xl);
  }
  .track-pill:hover {
    background: var(--sf2);
    border-radius: var(--r-lg);
  }
  .track-pill.active {
    background: var(--sc);
    color: var(--onsc);
    border-radius: 38px;
  }
  .track-pill :global(.pill-shape) {
    position: relative;
    width: 56px;
    height: 56px;
    flex: none;
    background: var(--pc);
    color: var(--onpc);
  }
  .track-pill :global(.pill-shape img) {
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
  .pill-meta {
    flex: 1;
    min-width: 0;
    padding-right: 4px;
    display: flex;
    flex-direction: column;
    gap: 2px;
  }
  .track-title,
  .track-artist {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .track-artist {
    color: var(--onv);
  }
  .track-pill.active .track-artist {
    color: var(--onsc);
    opacity: 0.82;
  }
  .play-btn-placeholder {
    width: 44px;
    height: 44px;
    flex: none;
  }
  .play-btn {
    width: 44px;
    height: 44px;
    flex: none;
    border: 0;
    border-radius: 22px;
    display: grid;
    place-items: center;
    cursor: pointer;
    background: var(--sc);
    color: var(--onsc);
    transition:
      border-radius var(--dur-spring-fast) var(--spring-fast),
      background-color var(--dur-short4) var(--ease-emphasized),
      color var(--dur-short4) var(--ease-emphasized);
  }
  .play-btn:hover {
    border-radius: var(--r-lg);
    background: var(--p);
    color: var(--onp);
  }
  .play-btn.playing {
    border-radius: var(--r-md);
    background: var(--p);
    color: var(--onp);
  }
  @media (max-width: 720px) {
    .pill-list {
      grid-template-columns: 1fr;
    }
    .track-pill:where(:nth-child(2)) {
      border-top-right-radius: var(--r-sm);
    }
    .track-pill:where(:first-child) {
      border-top-left-radius: var(--r-xl);
      border-top-right-radius: var(--r-xl);
    }
    .track-pill:where(:nth-last-child(2):nth-child(odd)) {
      border-bottom-left-radius: var(--r-sm);
    }
    .track-pill:where(:last-child) {
      border-bottom-left-radius: var(--r-xl);
      border-bottom-right-radius: var(--r-xl);
    }
  }
</style>
