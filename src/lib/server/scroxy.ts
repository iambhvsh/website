import { fetchWithTimeout } from '#lib/api/client.ts';
import { ScroxyFetchError, readSafeText } from '#lib/api/scroxy.ts';
import type { ListeningActivity, NowPlayingTrack } from '#lib/types/index.ts';
import { sanitizeHttpsUrl } from '#lib/utils/index.ts';

interface RawProxyTrack {
  name?: unknown;
  artist?: unknown;
  album?: unknown;
  date?: unknown;
  url?: unknown;
  artworkUrl?: unknown;
  isLive?: unknown;
}

interface RawProxyResponse {
  nowPlaying?: RawProxyTrack | null;
  lastPlayed?: RawProxyTrack | null;
}

function normalizeTrack(raw: RawProxyTrack | null | undefined): NowPlayingTrack | null {
  if (!raw) return null;
  const name = readSafeText(raw.name);
  const artist = readSafeText(raw.artist);
  if (!name || !artist) return null;

  return {
    name,
    artist,
    album: readSafeText(raw.album),
    date: readSafeText(raw.date),
    url: sanitizeHttpsUrl(raw.url, [
      'music.apple.com',
      'music.youtube.com',
      'youtube.com',
      'youtu.be',
      'open.spotify.com',
    ]),
    artworkUrl: sanitizeHttpsUrl(raw.artworkUrl, [
      'mzstatic.com',
      'i.ytimg.com',
      'lh3.googleusercontent.com',
      'i.scdn.co',
      'freetls.fastly.net',
      'akamaized.net',
    ]),
    isLive: Boolean(raw.isLive),
  };
}

export async function fetchScroxyActivity(
  timeoutMs = 10000,
  externalSignal?: AbortSignal
): Promise<ListeningActivity> {
  const url = process.env.SCROXY_URL?.trim();
  if (!url) throw new ScroxyFetchError('SCROXY_URL is not configured');
  const secret = process.env.SCROXY_SECRET?.trim();
  const res = await fetchWithTimeout(url, timeoutMs, externalSignal, {
    headers: {
      Accept: 'application/json',
      'User-Agent': 'iambhvsh.in/scroxy-client',
      ...(secret ? { 'x-proxy-secret': secret } : {}),
    },
  });
  if (res.status === 429) throw new ScroxyFetchError('Scroxy rate limit exceeded', true);
  if (!res.ok) throw new ScroxyFetchError(`Scroxy returned ${res.status}`);

  const data = (await res.json()) as RawProxyResponse | null;
  if (!data || typeof data !== 'object') {
    throw new ScroxyFetchError('Invalid response from Scroxy');
  }

  return {
    nowPlaying: normalizeTrack(data.nowPlaying),
    lastPlayed: normalizeTrack(data.lastPlayed),
  };
}
