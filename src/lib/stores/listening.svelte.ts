import {
  fetchItunesMedia,
  fetchListeningActivity,
  fetchTrackLyrics,
  ScroxyFetchError,
  UnisonFetchError,
} from '#lib/api/index.ts';
import type { NowPlayingTrack, TrackLyrics } from '#lib/types/index.ts';

const LIVE_POLL_MS = 20_000;
const IDLE_POLL_MS = 60_000;
const MAX_BACKOFF_MS = 180_000;

export function createListeningState() {
  let track = $state<NowPlayingTrack | null>(null);
  let lastPlayed = $state<NowPlayingTrack | null>(null);
  let artworkSrc = $state('');
  let fallbackArtworkUrl = $state('');
  let artworkLoaded = $state(false);
  let previewUrl = $state('');
  let appleMusicUrl = $state('');
  let loading = $state(false);
  let failed = $state(false);

  let lyricsEnabled = $state(false);
  let lyrics = $state<TrackLyrics | null>(null);
  let lyricsLoading = $state(false);
  let lyricsReady = $state(false);
  let lyricsError = $state('');

  let requestSeq = 0;
  let activeController: AbortController | undefined;
  let failureStreak = 0;
  let lastFetchAt = 0;
  let pollTimer: ReturnType<typeof setTimeout> | undefined;
  let lyricsSeq = 0;
  let lyricsController: AbortController | undefined;

  function clearMedia() {
    artworkSrc = '';
    fallbackArtworkUrl = '';
    artworkLoaded = false;
    previewUrl = '';
    appleMusicUrl = '';
    lyrics = null;
    lyricsError = '';
    lyricsReady = false;
  }

  function clearPollTimer() {
    if (pollTimer !== undefined) {
      clearTimeout(pollTimer);
      pollTimer = undefined;
    }
  }

  function schedulePoll() {
    clearPollTimer();
    if (typeof document !== 'undefined' && document.hidden) return;
    const base = track?.isLive ? LIVE_POLL_MS : IDLE_POLL_MS;
    const delay =
      failureStreak === 0 ? base : Math.min(MAX_BACKOFF_MS, base * 2 ** (failureStreak - 1));
    pollTimer = setTimeout(() => void loadTrack({ silent: true }), delay);
  }

  async function loadLyrics(target: NowPlayingTrack, forceRefresh = false) {
    lyricsController?.abort();
    const controller = new AbortController();
    lyricsController = controller;
    const seq = ++lyricsSeq;
    lyricsLoading = true;
    lyricsReady = false;
    lyricsError = '';
    try {
      const result = await fetchTrackLyrics(
        target.artist,
        target.name,
        controller.signal,
        forceRefresh,
        target.album
      );
      if (seq !== lyricsSeq || controller.signal.aborted) return;
      lyrics = result;
      lyricsReady = true;
    } catch (err) {
      if (seq !== lyricsSeq || controller.signal.aborted) return;
      lyrics = null;
      lyricsError =
        err instanceof UnisonFetchError && err.rateLimited
          ? 'Rate limited, try again shortly.'
          : 'Couldn’t load lyrics.';
      lyricsReady = true;
    } finally {
      if (seq === lyricsSeq) lyricsLoading = false;
    }
  }

  function isSameTrack(a: NowPlayingTrack | null, b: NowPlayingTrack): boolean {
    return a?.name === b.name && a.artist === b.artist && a.album === b.album;
  }

  function applyTrack(latest: NowPlayingTrack, silent: boolean, onBeforeReset?: () => void) {
    if (silent) onBeforeReset?.();
    track = latest;
    clearMedia();
    artworkSrc = latest.artworkUrl;
    if (lyricsEnabled) {
      void loadLyrics(latest, !silent);
      return;
    }
    lyricsController?.abort();
    lyricsLoading = false;
  }

  function handleLoadError(err: unknown, silent: boolean) {
    const rateLimited = err instanceof ScroxyFetchError && err.rateLimited;
    failureStreak = rateLimited ? Math.max(failureStreak + 1, 2) : failureStreak + 1;
    failed = true;
    if (silent && !track?.isLive) return;
    track = null;
    lastPlayed = null;
    clearMedia();
    lyricsController?.abort();
    lyricsLoading = false;
  }

  async function loadTrack(options?: { silent?: boolean; onBeforeReset?: () => void }) {
    const silent = Boolean(options?.silent && track);
    clearPollTimer();
    activeController?.abort();
    const controller = new AbortController();
    activeController = controller;
    lastFetchAt = Date.now();
    if (!silent) {
      options?.onBeforeReset?.();
      loading = true;
      failed = false;
    }
    const seq = ++requestSeq;
    try {
      const activity = await fetchListeningActivity(10000, controller.signal);
      if (seq !== requestSeq || controller.signal.aborted) return;
      const latest = activity.nowPlaying ?? activity.lastPlayed;
      if (!latest) throw new ScroxyFetchError('No tracks returned');
      failureStreak = 0;
      failed = false;
      lastPlayed = activity.lastPlayed;
      if (silent && isSameTrack(track, latest)) {
        track = latest;
        return;
      }
      applyTrack(latest, silent, options?.onBeforeReset);
      const media = await fetchItunesMedia(
        latest.artist,
        latest.name,
        latest.album,
        controller.signal
      );
      if (seq !== requestSeq || controller.signal.aborted) return;
      if (media.artworkUrl && artworkSrc !== media.artworkUrl) {
        fallbackArtworkUrl = latest.artworkUrl;
        artworkLoaded = false;
        artworkSrc = media.artworkUrl;
      }
      previewUrl = media.previewUrl;
      appleMusicUrl = media.appleMusicUrl ?? '';
    } catch (err) {
      if (seq === requestSeq && !controller.signal.aborted) handleLoadError(err, silent);
    } finally {
      if (seq === requestSeq) {
        loading = false;
        schedulePoll();
      }
    }
  }

  return {
    get track() {
      return track;
    },
    get lastPlayed() {
      return lastPlayed;
    },
    get artworkSrc() {
      return artworkSrc;
    },
    set artworkSrc(v: string) {
      artworkSrc = v;
    },
    get fallbackArtworkUrl() {
      return fallbackArtworkUrl;
    },
    get artworkLoaded() {
      return artworkLoaded;
    },
    set artworkLoaded(v: boolean) {
      artworkLoaded = v;
    },
    get previewUrl() {
      return previewUrl;
    },
    get appleMusicUrl() {
      return appleMusicUrl;
    },
    set previewUrl(v: string) {
      previewUrl = v;
    },
    get loading() {
      return loading;
    },
    get failed() {
      return failed;
    },
    get lyricsEnabled() {
      return lyricsEnabled;
    },
    get lyrics() {
      return lyrics;
    },
    get lyricsLoading() {
      return lyricsLoading;
    },
    get lyricsReady() {
      return lyricsReady;
    },
    get lyricsError() {
      return lyricsError;
    },
    get lastFetchAt() {
      return lastFetchAt;
    },
    toggleLyrics() {
      lyricsEnabled = !lyricsEnabled;
      if (lyricsEnabled && track && !lyricsReady && !lyricsLoading) void loadLyrics(track);
    },
    clearPollTimer,
    schedulePoll,
    loadTrack,
    destroy() {
      clearPollTimer();
      requestSeq += 1;
      activeController?.abort();
      lyricsController?.abort();
    },
  };
}
