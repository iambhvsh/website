import type { TrackLyrics } from '#lib/types/index.ts';
import {
  createTimeoutSignal,
  parseLrcLyrics,
  parseLyricsContent,
  parsePlainLyrics,
  sanitizeHttpsUrl,
} from '#lib/utils/index.ts';

interface UnisonSubmitter {
  keyId?: unknown;
  displayName?: unknown;
}

interface UnisonLyricsData {
  videoId?: unknown;
  lyrics?: unknown;
  format?: unknown;
  submitter?: UnisonSubmitter;
}

interface UnisonApiResponse {
  success?: unknown;
  error?: unknown;
  code?: unknown;
  data?: UnisonLyricsData;
}

export class UnisonFetchError extends Error {
  readonly rateLimited: boolean;

  constructor(message: string, rateLimited = false) {
    super(message);
    this.rateLimited = rateLimited;
  }
}

const UNISON_BASE = 'https://unison.betterlyrics.org';
const MAX_CACHE_ENTRIES = 24;
const SAFE_ID_RE = /^[a-zA-Z0-9_-]{4,128}$/;

const lyricsCache = new Map<string, TrackLyrics | null>();

function cacheKey(artist: string, song: string, album: string): string {
  return JSON.stringify([artist, song, album].map((value) => value.toLowerCase()));
}

function setCachedLyrics(key: string, value: TrackLyrics | null): void {
  if (lyricsCache.size >= MAX_CACHE_ENTRIES) {
    const oldest = lyricsCache.keys().next().value;
    if (oldest !== undefined) lyricsCache.delete(oldest);
  }
  lyricsCache.set(key, value);
}

function toSafeUnisonPathId(raw: unknown): string {
  if (typeof raw !== 'string') return '';
  const trimmed = raw.trim();
  return SAFE_ID_RE.test(trimmed) ? trimmed : '';
}

function mapUnisonData(data: UnisonLyricsData | undefined): TrackLyrics | null {
  if (!data || typeof data !== 'object') return null;

  const lines = parseLyricsContent(data.lyrics, data.format);
  if (!lines.length) return null;

  const videoId = toSafeUnisonPathId(data.videoId);
  const rawSongUrl = videoId ? `${UNISON_BASE}/song/${encodeURIComponent(videoId)}` : UNISON_BASE;
  const songUrl = sanitizeHttpsUrl(rawSongUrl, ['unison.betterlyrics.org'], UNISON_BASE);

  const keyId = toSafeUnisonPathId(data.submitter?.keyId);
  const rawSubmitterUrl = keyId ? `${UNISON_BASE}/curator/${encodeURIComponent(keyId)}` : '';
  const submitterUrl = sanitizeHttpsUrl(rawSubmitterUrl, ['unison.betterlyrics.org']);

  const rawName =
    typeof data.submitter?.displayName === 'string' ? data.submitter.displayName.trim() : '';

  return {
    lines,
    songUrl,
    submitterName: rawName || (submitterUrl ? 'Unison contributor' : ''),
    submitterUrl,
    source: 'unison' as const,
  };
}

// ── LRCLib ────────────────────────────────────────────────────────────────────

const LRCLIB_BASE = 'https://lrclib.net';
const LRCLIB_CLIENT = 'iambhvsh-portfolio v1.0 (https://iambhvsh.in)';

interface LrclibRecord {
  id?: unknown;
  plainLyrics?: unknown;
  syncedLyrics?: unknown;
  instrumental?: unknown;
}

function parseLrclibLines(json: LrclibRecord): string[] {
  if (typeof json.syncedLyrics === 'string' && json.syncedLyrics.trim()) {
    return parseLrcLyrics(json.syncedLyrics);
  }
  if (typeof json.plainLyrics === 'string' && json.plainLyrics.trim()) {
    return parsePlainLyrics(json.plainLyrics);
  }
  return [];
}

async function queryLrclib(
  song: string,
  artist: string,
  album: string,
  externalSignal?: AbortSignal,
  timeoutMs = 8000
): Promise<TrackLyrics | null> {
  const req = createTimeoutSignal(timeoutMs, externalSignal);
  try {
    const params = new URLSearchParams({ track_name: song, artist_name: artist });
    if (album) params.set('album_name', album);
    const res = await fetch(`${LRCLIB_BASE}/api/get?${params.toString()}`, {
      signal: req.signal,
      credentials: 'omit',
      referrerPolicy: 'no-referrer',
      headers: { 'Lrclib-Client': LRCLIB_CLIENT },
    });

    if (res.status === 404 || !res.ok) return null;

    const json = (await res.json()) as LrclibRecord;
    if (json?.instrumental === true) return null;

    // Prefer synced (strip timestamps) → fall back to plain
    const lines = parseLrclibLines(json);

    if (!lines.length) return null;

    const id = typeof json.id === 'number' ? json.id : null;
    const submitterUrl = sanitizeHttpsUrl(
      id ? `${LRCLIB_BASE}/api/get/${id}` : LRCLIB_BASE,
      ['lrclib.net'],
      LRCLIB_BASE
    );
    return {
      lines,
      songUrl: LRCLIB_BASE,
      submitterName: 'LRCLib',
      submitterUrl,
      source: 'lrclib' as const,
    };
  } finally {
    req.cleanup();
  }
}

async function queryUnison(
  song: string,
  artist: string,
  externalSignal?: AbortSignal,
  timeoutMs = 8000
): Promise<TrackLyrics | null> {
  const req = createTimeoutSignal(timeoutMs, externalSignal);
  try {
    const params = new URLSearchParams({ song, artist });
    const res = await fetch(`${UNISON_BASE}/lyrics?${params.toString()}`, {
      signal: req.signal,
      credentials: 'omit',
      referrerPolicy: 'no-referrer',
    });

    if (res.status === 404 || res.status === 503) return null;
    if (res.status === 429) throw new UnisonFetchError('Unison rate limit exceeded', true);
    if (!res.ok) throw new UnisonFetchError(`Unison API returned ${res.status}`);
    const json = (await res.json()) as UnisonApiResponse;
    return json?.success === true ? mapUnisonData(json.data) : null;
  } finally {
    req.cleanup();
  }
}

function buildArtistCandidates(cleanArtist: string): string[] {
  const primaryArtist = cleanArtist.split(/[,&/]/)[0]?.trim() || '';
  if (primaryArtist && primaryArtist !== cleanArtist) {
    return [cleanArtist, primaryArtist];
  }
  return [cleanArtist];
}

async function findFirstLyricsHit(
  candidates: string[],
  queryFn: (candidateArtist: string) => Promise<TrackLyrics | null>,
  externalSignal?: AbortSignal
): Promise<TrackLyrics | null> {
  for (const candidateArtist of candidates) {
    if (externalSignal?.aborted) return null;
    const hit = await queryFn(candidateArtist);
    if (hit) return hit;
  }
  return null;
}

export async function fetchTrackLyrics(
  artist: string,
  song: string,
  externalSignal?: AbortSignal,
  forceRefresh = false,
  album = ''
): Promise<TrackLyrics | null> {
  const cleanArtist = artist.trim();
  const cleanSong = song.trim();
  const cleanAlbum = album.trim();
  if (!cleanArtist || !cleanSong) return null;

  const key = cacheKey(cleanArtist, cleanSong, cleanAlbum);
  if (!forceRefresh && lyricsCache.has(key)) {
    return lyricsCache.get(key) ?? null;
  }

  const candidates = buildArtistCandidates(cleanArtist);

  let unisonError: unknown;
  const hit =
    (await findFirstLyricsHit(
      candidates,
      (candidateArtist) => queryUnison(cleanSong, candidateArtist, externalSignal),
      externalSignal
    ).catch((error: unknown) => {
      unisonError = error;
      return null;
    })) ??
    (await findFirstLyricsHit(
      candidates,
      (candidateArtist) => queryLrclib(cleanSong, candidateArtist, cleanAlbum, externalSignal),
      externalSignal
    ));

  if (externalSignal?.aborted) return null;
  if (!hit && unisonError) throw unisonError;

  setCachedLyrics(key, hit);
  return hit;
}
