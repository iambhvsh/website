import type { ItunesMedia, ListeningActivity, NowPlayingTrack } from '#lib/types/index.ts';
import { sanitizeHttpsUrl } from '#lib/utils/index.ts';
import { cleanTrackText, readSafeText, ScroxyFetchError } from './scroxy';
import { fetchJson, fetchWithTimeout } from './client';

interface ItunesResult {
  artistName?: unknown;
  collectionName?: unknown;
  trackName?: unknown;
  artworkUrl100?: unknown;
  previewUrl?: unknown;
  trackViewUrl?: unknown;
  primaryGenreName?: unknown;
  releaseDate?: unknown;
  trackTimeMillis?: unknown;
}

interface ItunesQuery {
  query: string;
  entity: 'album' | 'song';
  country: string;
}

interface ItunesMatchContext {
  artistParts: string[];
  normTrack: string;
  normAlbum: string;
}

function normalize(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

function splitArtistParts(artist: string): string[] {
  return artist
    .split(/[,&/]|\band\b/i)
    .map((part) => normalize(part))
    .filter(Boolean);
}

function matchesTitle(candidate: string, target: string): boolean {
  if (!target) return true;
  if (candidate === target) return true;
  return Boolean(candidate) && (candidate.includes(target) || target.includes(candidate));
}

function scoreItunesHit(
  item: ItunesResult,
  entity: 'album' | 'song',
  ctx: ItunesMatchContext
): number {
  const itemArtist = normalize(readSafeText(item.artistName));
  const itemAlbum = normalize(cleanTrackText(readSafeText(item.collectionName)));
  const itemTrack = normalize(cleanTrackText(readSafeText(item.trackName)));

  const matchedTitle =
    entity === 'song'
      ? matchesTitle(itemTrack, ctx.normTrack)
      : Boolean(ctx.normAlbum) && matchesTitle(itemAlbum, ctx.normAlbum);
  if (!matchedTitle) return -1;

  const matchedArtists = ctx.artistParts.filter((part) => itemArtist.includes(part)).length;
  if (ctx.artistParts.length > 0 && matchedArtists === 0) return -1;

  let score = matchedArtists * 10;
  if (entity === 'song' && ctx.normTrack && itemTrack === ctx.normTrack) score += 5;
  if (ctx.normAlbum && itemAlbum.includes(ctx.normAlbum)) score += 3;
  return score;
}

function pickBestItunesHit(
  results: ItunesResult[],
  entity: 'album' | 'song',
  ctx: ItunesMatchContext
): ItunesResult | undefined {
  let bestHit: ItunesResult | undefined;
  let bestScore = -1;

  for (const item of results) {
    const score = scoreItunesHit(item, entity, ctx);
    if (score > bestScore) {
      bestScore = score;
      bestHit = item;
    }
  }

  return bestHit;
}

function formatDurationMs(ms: unknown): string {
  if (typeof ms !== 'number' || !Number.isFinite(ms) || ms <= 0) return '';
  const totalSec = Math.round(ms / 1000);
  const mins = Math.floor(totalSec / 60);
  const secs = totalSec % 60;
  return `${mins}:${String(secs).padStart(2, '0')}`;
}

function extractItunesMedia(hit: ItunesResult | undefined): ItunesMedia {
  if (!hit) return { artworkUrl: '', previewUrl: '' };

  const rawArtwork = readSafeText(hit.artworkUrl100);
  const upgraded = rawArtwork
    ? rawArtwork.replace(/^http:/i, 'https:').replace(/\b\d{1,5}x\d{1,5}bb/, '600x600bb')
    : '';
  const rawDate = readSafeText(hit.releaseDate);
  const yearMatch = /^(\d{4})/.exec(rawDate);

  return {
    artworkUrl: sanitizeHttpsUrl(upgraded, ['mzstatic.com']),
    previewUrl: sanitizeHttpsUrl(readSafeText(hit.previewUrl), ['itunes.apple.com']),
    appleMusicUrl: sanitizeHttpsUrl(hit.trackViewUrl, ['music.apple.com']),
    genre: readSafeText(hit.primaryGenreName),
    releaseYear: yearMatch ? yearMatch[1] : '',
    durationText: formatDurationMs(hit.trackTimeMillis),
  };
}

async function queryItunesMedia(
  spec: ItunesQuery,
  ctx: ItunesMatchContext,
  externalSignal?: AbortSignal,
  timeoutMs = 6000
): Promise<ItunesMedia> {
  try {
    const url = `https://itunes.apple.com/search?term=${encodeURIComponent(spec.query)}&country=${spec.country}&media=music&entity=${spec.entity}&limit=5`;
    const data = await fetchJson<{ results?: ItunesResult[] }>(url, timeoutMs, externalSignal);
    const results = Array.isArray(data.results) ? data.results : [];
    return extractItunesMedia(pickBestItunesHit(results, spec.entity, ctx));
  } catch {
    return { artworkUrl: '', previewUrl: '' };
  }
}

function buildItunesQueries(artist: string, track: string, album: string): ItunesQuery[] {
  const primaryArtist = artist.split(/[,&/]/)[0]?.trim() || '';
  const queries: ItunesQuery[] = [
    { query: `${artist} ${track}`, entity: 'song', country: 'IN' },
    { query: `${artist} ${track}`, entity: 'song', country: 'US' },
  ];

  if (primaryArtist && primaryArtist !== artist) {
    queries.push(
      { query: `${primaryArtist} ${track}`, entity: 'song', country: 'IN' },
      { query: `${primaryArtist} ${track}`, entity: 'song', country: 'US' }
    );
  }

  if (album) {
    const albumQuery = `${primaryArtist || artist} ${album}`;
    queries.push(
      { query: albumQuery, entity: 'album', country: 'IN' },
      { query: albumQuery, entity: 'album', country: 'US' }
    );
  }

  return queries;
}

function mergeItunesMedia(acc: ItunesMedia, next: ItunesMedia): ItunesMedia {
  return {
    artworkUrl: acc.artworkUrl || next.artworkUrl,
    previewUrl: acc.previewUrl || next.previewUrl,
    appleMusicUrl: acc.appleMusicUrl || next.appleMusicUrl,
    genre: acc.genre || next.genre || '',
    releaseYear: acc.releaseYear || next.releaseYear || '',
    durationText: acc.durationText || next.durationText || '',
  };
}

const mediaCache = new Map<string, ItunesMedia>();

export async function fetchItunesMedia(
  artist: string,
  track: string,
  album: string,
  externalSignal?: AbortSignal,
  timeoutMs = 6000
): Promise<ItunesMedia> {
  const cacheKey = `${artist}|${track}|${album}`.toLowerCase();
  const cached = mediaCache.get(cacheKey);
  if (cached) return cached;

  const ctx: ItunesMatchContext = {
    artistParts: splitArtistParts(artist),
    normTrack: normalize(track),
    normAlbum: normalize(album),
  };

  let result: ItunesMedia = {
    artworkUrl: '',
    previewUrl: '',
    genre: '',
    releaseYear: '',
    durationText: '',
  };
  for (const spec of buildItunesQueries(artist, track, album)) {
    if (!spec.query.trim() || externalSignal?.aborted) continue;
    result = mergeItunesMedia(result, await queryItunesMedia(spec, ctx, externalSignal, timeoutMs));
    if (result.artworkUrl && result.previewUrl && result.genre) break;
  }

  if (result.artworkUrl || result.previewUrl || result.appleMusicUrl) {
    mediaCache.set(cacheKey, result);
  }
  return result;
}

export async function fetchListeningActivity(
  timeoutMs = 10000,
  externalSignal?: AbortSignal
): Promise<ListeningActivity> {
  const res = await fetchWithTimeout('/api/music', timeoutMs, externalSignal);
  if (res.status === 429) throw new ScroxyFetchError('Scroxy rate limit exceeded', true);
  if (!res.ok) throw new ScroxyFetchError(`Music API returned ${res.status}`);

  const activity = (await res.json()) as Partial<ListeningActivity> | null;
  if (
    !activity ||
    typeof activity !== 'object' ||
    !('nowPlaying' in activity) ||
    !('lastPlayed' in activity)
  ) {
    throw new ScroxyFetchError('No listening activity returned');
  }
  return {
    nowPlaying: sanitizeTrack(activity.nowPlaying),
    lastPlayed: sanitizeTrack(activity.lastPlayed),
  };
}

function sanitizeTrack(track: Partial<NowPlayingTrack> | null | undefined): NowPlayingTrack | null {
  if (!track || typeof track.name !== 'string') return null;

  return {
    name: track.name,
    artist: typeof track.artist === 'string' ? track.artist : '',
    album: typeof track.album === 'string' ? track.album : '',
    date: typeof track.date === 'string' ? track.date : '',
    url: sanitizeHttpsUrl(track.url, [
      'music.apple.com',
      'music.youtube.com',
      'youtube.com',
      'youtu.be',
      'open.spotify.com',
    ]),
    artworkUrl: sanitizeHttpsUrl(track.artworkUrl, [
      'mzstatic.com',
      'i.ytimg.com',
      'lh3.googleusercontent.com',
      'i.scdn.co',
      'freetls.fastly.net',
      'akamaized.net',
    ]),
    isLive: Boolean(track.isLive),
  };
}
