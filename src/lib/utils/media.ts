import type { NowPlayingTrack } from '#lib/types/index.ts';

function getArtworkType(url: string): string | undefined {
  if (/\.png(?:\?|$)/i.test(url)) return 'image/png';
  if (/\.webp(?:\?|$)/i.test(url)) return 'image/webp';
  if (/\.jpe?g(?:\?|$)/i.test(url)) return 'image/jpeg';
  return undefined;
}

export function syncMediaMetadata(
  track: NowPlayingTrack | null,
  artworkSrc: string,
  previewUrl: string
) {
  if (
    typeof navigator === 'undefined' ||
    !('mediaSession' in navigator) ||
    typeof MediaMetadata === 'undefined' ||
    !track ||
    !previewUrl
  ) {
    return;
  }

  const type = getArtworkType(artworkSrc);
  const sizes = artworkSrc.includes('600x600') ? '600x600' : '300x300';
  const artwork: MediaImage[] = artworkSrc
    ? [{ src: artworkSrc, sizes, ...(type ? { type } : {}) }]
    : [];

  navigator.mediaSession.metadata = new MediaMetadata({
    title: track.name,
    artist: track.artist,
    album: track.album,
    artwork,
  });
}

export function syncMediaPlaybackState(previewPlaying: boolean, previewUrl: string) {
  if (typeof navigator === 'undefined' || !('mediaSession' in navigator)) return;
  if (previewPlaying) {
    navigator.mediaSession.playbackState = 'playing';
  } else if (previewUrl) {
    navigator.mediaSession.playbackState = 'paused';
  } else {
    navigator.mediaSession.playbackState = 'none';
  }
}

export function syncMediaPosition(
  audioEl: HTMLAudioElement | undefined,
  duration: number,
  currentTime: number
) {
  if (
    typeof navigator === 'undefined' ||
    !('mediaSession' in navigator) ||
    typeof navigator.mediaSession.setPositionState !== 'function'
  ) {
    return;
  }
  const total =
    audioEl?.duration && Number.isFinite(audioEl.duration) ? audioEl.duration : duration;
  if (!total || !Number.isFinite(total) || total <= 0) return;

  const rawPos = audioEl ? audioEl.currentTime : currentTime;
  const position = Math.max(0, Math.min(total, Number.isFinite(rawPos) ? rawPos : 0));
  try {
    navigator.mediaSession.setPositionState({
      duration: total,
      playbackRate: audioEl?.playbackRate || 1,
      position,
    });
  } catch {}
}

export function clearMediaPosition() {
  if (
    typeof navigator === 'undefined' ||
    !('mediaSession' in navigator) ||
    typeof navigator.mediaSession.setPositionState !== 'function'
  ) {
    return;
  }
  try {
    navigator.mediaSession.setPositionState();
  } catch {}
}

function setMediaAction(action: MediaSessionAction, handler: MediaSessionActionHandler | null) {
  if (typeof navigator === 'undefined' || !('mediaSession' in navigator)) return;
  try {
    navigator.mediaSession.setActionHandler(action, handler);
  } catch {}
}

export function registerMediaHandlers(opts: {
  getAudio: () => HTMLAudioElement | undefined;
  getDuration: () => number;
  setCurrentTime: (t: number) => void;
  onStop: () => void;
}) {
  setMediaAction('play', () => {
    void opts
      .getAudio()
      ?.play()
      .catch(() => {});
  });
  setMediaAction('pause', () => {
    opts.getAudio()?.pause();
  });
  setMediaAction('seekto', (details) => {
    const audioEl = opts.getAudio();
    if (!audioEl || details.seekTime == null) return;
    const total = opts.getDuration() > 0 ? opts.getDuration() : 30;
    const next = Math.max(0, Math.min(total, details.seekTime));
    audioEl.currentTime = next;
    opts.setCurrentTime(next);
    syncMediaPosition(audioEl, total, next);
  });
  setMediaAction('seekbackward', (details) => {
    const audioEl = opts.getAudio();
    if (!audioEl) return;
    const next = Math.max(0, audioEl.currentTime - (details.seekOffset ?? 5));
    audioEl.currentTime = next;
    opts.setCurrentTime(next);
    syncMediaPosition(audioEl, opts.getDuration(), next);
  });
  setMediaAction('seekforward', (details) => {
    const audioEl = opts.getAudio();
    if (!audioEl) return;
    const total = opts.getDuration() > 0 ? opts.getDuration() : 30;
    const next = Math.min(total, audioEl.currentTime + (details.seekOffset ?? 5));
    audioEl.currentTime = next;
    opts.setCurrentTime(next);
    syncMediaPosition(audioEl, total, next);
  });
  setMediaAction('stop', opts.onStop);
}

export function clearMediaSession() {
  if (typeof navigator === 'undefined' || !('mediaSession' in navigator)) return;
  navigator.mediaSession.metadata = null;
  navigator.mediaSession.playbackState = 'none';
  clearMediaPosition();
  for (const action of [
    'play',
    'pause',
    'seekto',
    'seekbackward',
    'seekforward',
    'stop',
  ] as const) {
    setMediaAction(action, null);
  }
}
