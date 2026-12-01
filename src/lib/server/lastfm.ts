import { DOMParser, type Element } from '@xmldom/xmldom';
import { cleanTrackText, LastFmFetchError, readSafeText } from '#lib/api/lastfm.ts';
import { SITE } from '#lib/config/site.ts';
import type { ListeningActivity, NowPlayingTrack } from '#lib/types/index.ts';
import { createTimeoutSignal, sanitizeHttpsUrl } from '#lib/utils/url.ts';

const RECENT_TRACKS_URL = `${SITE.lastfmUrl}/partial/recenttracks`;
const LASTFM_USER_AGENT = `${new URL(SITE.origin).hostname} public listening status (${SITE.origin}/music)`;
const DEFAULT_ART_HASH = '2a96cbd8b46e442fc41c2b86b821562f';
const ARTWORK_DOMAINS = ['freetls.fastly.net', 'akamaized.net'] as const;

function readTrack(row: Element, isLive: boolean): NowPlayingTrack {
  const nameLink = row
    .getElementsByClassName('chartlist-name')
    .item(0)
    ?.getElementsByTagName('a')
    .item(0);
  const artistCell = row.getElementsByClassName('chartlist-artist').item(0);
  const artwork = row
    .getElementsByClassName('chartlist-image')
    .item(0)
    ?.getElementsByTagName('img')
    .item(0);
  const name = cleanTrackText(readSafeText(nameLink?.textContent));
  const artist = cleanTrackText(readSafeText(artistCell?.textContent));
  if (!name || !artist) throw new LastFmFetchError('Incomplete Last.fm track data');

  const href = nameLink?.getAttribute('href');
  const trackUrl =
    href && URL.canParse(href, SITE.lastfmUrl) ? new URL(href, SITE.lastfmUrl).href : '';
  const artworkUrl = artwork?.getAttribute('src') ?? '';
  const timestamp = row.attributes.getNamedItem('data-timestamp')?.value ?? '';

  return {
    name,
    artist,
    album: cleanTrackText(readSafeText(artwork?.getAttribute('alt'))),
    date:
      !isLive && /^\d{1,12}$/.test(timestamp)
        ? new Date(Number(timestamp) * 1000).toISOString()
        : '',
    url: sanitizeHttpsUrl(trackUrl, ['last.fm'], SITE.lastfmUrl),
    artworkUrl: artworkUrl.includes(DEFAULT_ART_HASH)
      ? ''
      : sanitizeHttpsUrl(artworkUrl, ['freetls.fastly.net', 'akamaized.net']),
    isLive,
  };
}

async function fetchActivityPage(url: string, signal: AbortSignal): Promise<ListeningActivity> {
  const res = await fetch(url, {
    headers: { Accept: 'text/html', 'User-Agent': LASTFM_USER_AGENT },
    signal,
    cache: 'no-store',
    credentials: 'omit',
    redirect: 'error',
    referrerPolicy: 'no-referrer',
  });
  if (res.status === 429) throw new LastFmFetchError('Last.fm rate limit exceeded', true);
  if (!res.ok) throw new LastFmFetchError(`HTTP ${res.status}`);

  const document = new DOMParser({ onError() {} }).parseFromString(await res.text(), 'text/html');
  const container =
    url === SITE.lastfmUrl ? document.getElementById('recent-tracks-section') : document;
  const rows = Array.from(container?.getElementsByClassName('chartlist-row') ?? []).filter(
    (row) => row.attributes.getNamedItem('data-scrobble-row') !== null
  );
  if (!rows.length) throw new LastFmFetchError('No scrobble rows found');

  const isLive = (row: Element) =>
    row.getElementsByClassName('chartlist-now-scrobbling').length > 0;
  const nowPlaying = rows.find(isLive);
  const lastPlayed = rows.find((row) => !isLive(row));
  return {
    nowPlaying: nowPlaying ? readTrack(nowPlaying, true) : null,
    lastPlayed: lastPlayed ? readTrack(lastPlayed, false) : null,
  };
}

function toErrorMessage(err: unknown): string {
  return err instanceof Error ? err.message : String(err);
}

function sanitizeProxyTrack(raw: Partial<NowPlayingTrack> | null | undefined): NowPlayingTrack | null {
  if (!raw || typeof raw.name !== 'string') return null;
  const name = cleanTrackText(readSafeText(raw.name));
  const artist = cleanTrackText(readSafeText(raw.artist));
  if (!name || !artist) return null;

  return {
    name,
    artist,
    album: cleanTrackText(readSafeText(raw.album)),
    date: readSafeText(raw.date),
    url: sanitizeHttpsUrl(raw.url, ['last.fm'], SITE.lastfmUrl),
    artworkUrl: sanitizeHttpsUrl(raw.artworkUrl, ARTWORK_DOMAINS),
    isLive: Boolean(raw.isLive),
  };
}

async function fetchProxyActivity(
  proxyUrl: string,
  secret: string | undefined,
  signal: AbortSignal
): Promise<ListeningActivity> {
  const headers: Record<string, string> = { Accept: 'application/json' };
  if (secret) headers['x-proxy-secret'] = secret;

  const res = await fetch(proxyUrl, {
    headers,
    signal,
    cache: 'no-store',
    credentials: 'omit',
    redirect: 'error',
    referrerPolicy: 'no-referrer',
  });
  if (res.status === 429) throw new LastFmFetchError('Last.fm rate limit exceeded', true);
  if (!res.ok) throw new LastFmFetchError(`Last.fm proxy returned ${res.status}`);

  const data = (await res.json()) as Partial<ListeningActivity> | null;
  if (!data || typeof data !== 'object' || !('nowPlaying' in data) || !('lastPlayed' in data)) {
    throw new LastFmFetchError('Invalid response from Last.fm proxy');
  }
  return {
    nowPlaying: sanitizeProxyTrack(data.nowPlaying),
    lastPlayed: sanitizeProxyTrack(data.lastPlayed),
  };
}

async function tryFetchPage(
  url: string,
  signal: AbortSignal
): Promise<{ activity: ListeningActivity } | { error: string }> {
  try {
    return { activity: await fetchActivityPage(url, signal) };
  } catch (err) {
    signal.throwIfAborted();
    if (err instanceof LastFmFetchError && err.rateLimited) throw err;
    return { error: toErrorMessage(err) };
  }
}

/** Read the current track and latest completed scrobble from the public profile. */
export async function fetchLastFmActivity(
  timeoutMs = 10000,
  externalSignal?: AbortSignal
): Promise<ListeningActivity> {
  const req = createTimeoutSignal(timeoutMs, externalSignal);
  const proxyUrl = process.env.LASTFM_PROXY_URL?.trim();

  try {
    if (proxyUrl) {
      return await fetchProxyActivity(
        proxyUrl,
        process.env.LASTFM_PROXY_SECRET?.trim(),
        req.signal
      );
    }

    const fragment = await tryFetchPage(RECENT_TRACKS_URL, req.signal);
    if ('activity' in fragment) return fragment.activity;

    const profile = await tryFetchPage(SITE.lastfmUrl, req.signal);
    if ('activity' in profile) return profile.activity;

    throw new LastFmFetchError(
      `Last.fm recent tracks: ${fragment.error}. Public profile: ${profile.error}.`
    );
  } finally {
    req.cleanup();
  }
}
