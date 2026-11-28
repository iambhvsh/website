import { createTimeoutSignal, sanitizeHttpsUrl } from './url';

const readText = (value: unknown): string => (typeof value === 'string' ? value.trim() : '');

async function fetchItunesArtistArtwork(
  artist: string,
  externalSignal?: AbortSignal
): Promise<string> {
  const target = artist.trim().toLowerCase();
  for (const country of ['in', 'us']) {
    const req = createTimeoutSignal(6000, externalSignal);
    try {
      const url = `https://itunes.apple.com/search?term=${encodeURIComponent(artist)}&country=${country}&media=music&entity=album&limit=5`;
      const res = await fetch(url, {
        signal: req.signal,
        credentials: 'omit',
        referrerPolicy: 'no-referrer',
      });
      if (!res.ok) continue;

      const data = (await res.json()) as {
        results?: Array<{ artistName?: unknown; artworkUrl100?: unknown }>;
      };
      const results = Array.isArray(data.results) ? data.results : [];
      const match =
        results.find((hit) => readText(hit.artistName).toLowerCase() === target) ?? results[0];
      const raw = readText(match?.artworkUrl100);
      const upgraded = raw
        ? raw.replace(/^http:/i, 'https:').replace(/\b\d{1,5}x\d{1,5}bb/, '240x240bb')
        : '';
      const safe = sanitizeHttpsUrl(upgraded, ['mzstatic.com']);
      if (safe) return safe;
    } catch {
      if (externalSignal?.aborted) return '';
    } finally {
      req.cleanup();
    }
  }
  return '';
}

export async function fetchArtistProfileImage(
  artist: string,
  externalSignal?: AbortSignal
): Promise<string> {
  const wikiSlug = artist.trim().replace(/\s+/g, '_');
  const wikiReq = createTimeoutSignal(6000, externalSignal);
  try {
    const wikiUrl = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(wikiSlug)}`;
    const res = await fetch(wikiUrl, {
      signal: wikiReq.signal,
      credentials: 'omit',
      referrerPolicy: 'no-referrer',
    });
    if (res.ok) {
      const data = (await res.json()) as {
        thumbnail?: { source?: unknown };
        originalimage?: { source?: unknown };
      };
      const raw = readText(data.thumbnail?.source) || readText(data.originalimage?.source);
      const safe = sanitizeHttpsUrl(raw, ['wikimedia.org', 'wikipedia.org']);
      if (safe) return safe;
    }
  } catch {
    if (externalSignal?.aborted) return '';
  } finally {
    wikiReq.cleanup();
  }

  return fetchItunesArtistArtwork(artist, externalSignal);
}
