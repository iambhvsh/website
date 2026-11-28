import {
  fetchItunesMedia,
  fetchLatestTrack,
  fetchTrackLyrics,
  LastFmFetchError,
  UnisonFetchError,
} from '$lib/api';
import type { NowPlayingTrack, TrackLyrics } from '$lib/types';

const LIVE_POLL_MS = 20_000;
const IDLE_POLL_MS = 60_000;
const MAX_BACKOFF_MS = 180_000;

export function createListeningState() {
  let track = $state<NowPlayingTrack | null>(null);
  let artworkSrc = $state('');
  let fallbackArtworkUrl = $state('');
  let artworkLoaded = $state(false);
  let previewUrl = $state('');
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
  let stackVisible = false;

  function clearMedia() {
    artworkSrc = '';
    fallbackArtworkUrl = '';
    artworkLoaded = false;
    previewUrl = '';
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
    return Boolean(a && a.name === b.name && a.artist === b.artist && a.album === b.album);
  }

  function applyTrack(latest: NowPlayingTrack, silent: boolean, onBeforeReset?: () => void) {
    if (silent) onBeforeReset?.();
    track = latest;
    clearMedia();
    artworkSrc = latest.artworkUrl;
    if (stackVisible || lyricsEnabled) {
      void loadLyrics(latest, !silent);
      return;
    }
    lyricsController?.abort();
    lyricsLoading = false;
  }

  function handleLoadError(err: unknown, silent: boolean) {
    const rateLimited = err instanceof LastFmFetchError && err.rateLimited;
    failureStreak = rateLimited ? Math.max(failureStreak + 1, 2) : failureStreak + 1;
    if (silent) return;
    failed = true;
    track = null;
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
      const latest = await fetchLatestTrack(10000, controller.signal);
      if (seq !== requestSeq || controller.signal.aborted) return;
      failureStreak = 0;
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
      fallbackArtworkUrl = media.artworkUrl;
      if (!artworkSrc && media.artworkUrl) artworkSrc = media.artworkUrl;
      previewUrl = media.previewUrl;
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
    setStackVisible(visible: boolean) {
      stackVisible = visible;
      if (visible && track && !lyricsReady && !lyricsLoading) void loadLyrics(track);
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
      activeController?.abort();
      lyricsController?.abort();
    },
  };
}
