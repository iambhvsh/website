import { DOMParser, type Element } from '@xmldom/xmldom';
import { cleanTrackText, LastFmFetchError, readSafeText } from '#lib/api/lastfm.ts';
import { SITE } from '#lib/config/site.ts';
import type { ListeningActivity, NowPlayingTrack } from '#lib/types/index.ts';
import { createTimeoutSignal, sanitizeHttpsUrl } from '#lib/utils/url.ts';

const RECENT_TRACKS_URL = `${SITE.lastfmUrl}/partial/recenttracks`;
const LASTFM_USER_AGENT = `${new URL(SITE.origin).hostname} public listening status (${SITE.origin}/music)`;
const DEFAULT_ART_HASH = '2a96cbd8b46e442fc41c2b86b821562f';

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

/** Read the current track and latest completed scrobble from the public profile. */
export async function fetchLastFmActivity(
  timeoutMs = 10000,
  externalSignal?: AbortSignal
): Promise<ListeningActivity> {
  const req = createTimeoutSignal(timeoutMs, externalSignal);

  try {
    try {
      return await fetchActivityPage(RECENT_TRACKS_URL, req.signal);
    } catch (fragmentError) {
      req.signal.throwIfAborted();
      if (fragmentError instanceof LastFmFetchError && fragmentError.rateLimited)
        throw fragmentError;

      try {
        return await fetchActivityPage(SITE.lastfmUrl, req.signal);
      } catch (profileError) {
        req.signal.throwIfAborted();
        if (profileError instanceof LastFmFetchError && profileError.rateLimited)
          throw profileError;
        const fragment =
          fragmentError instanceof Error ? fragmentError.message : String(fragmentError);
        const profile = profileError instanceof Error ? profileError.message : String(profileError);
        throw new LastFmFetchError(
          `Last.fm recent tracks: ${fragment}. Public profile: ${profile}.`
        );
      }
    }
  } finally {
    req.cleanup();
  }
}
