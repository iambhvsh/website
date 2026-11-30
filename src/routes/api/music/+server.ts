import { LASTFM_API_KEY } from '$app/env/private';
import { LastFmFetchError } from '#lib/api/lastfm.ts';
import { fetchLastFmLatestTrack } from '#lib/server/lastfm.ts';
import { metric } from '@vercel/functions';
import type { RequestHandler } from './$types';

export const prerender = false;

const UNCACHED_HEADERS = { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' };

/** Proxy Last.fm recent track lookups server-side so LASTFM_API_KEY stays secret. */
export const GET: RequestHandler = async ({ request }) => {
  const startedAt = performance.now();
  const apiKey = LASTFM_API_KEY;

  if (!apiKey) {
    console.error('LASTFM_API_KEY is not configured');
    metric('music.lastfm_fetch', 1, { outcome: 'missing_key' });
    metric('music.lastfm_duration_ms', performance.now() - startedAt, { outcome: 'missing_key' });
    return Response.json(
      { error: 'Last.fm service is not configured' },
      { status: 500, headers: UNCACHED_HEADERS }
    );
  }

  let outcome = 'success';
  try {
    const track = await fetchLastFmLatestTrack(apiKey, 10000, request.signal);
    return Response.json(track, {
      headers: {
        'Cache-Control': 'public, max-age=0, s-maxage=10, stale-while-revalidate=30',
        'X-Robots-Tag': 'noindex',
      },
    });
  } catch (err) {
    const rateLimited = err instanceof LastFmFetchError && err.rateLimited;
    outcome = rateLimited ? 'rate_limited' : 'error';
    console.error('Failed to fetch Last.fm track:', err instanceof Error ? err.message : err);
    return Response.json(
      {
        error: rateLimited ? 'Last.fm rate limit exceeded' : 'Failed to fetch latest track',
        rateLimited,
      },
      { status: rateLimited ? 429 : 502, headers: UNCACHED_HEADERS }
    );
  } finally {
    metric('music.lastfm_fetch', 1, { outcome });
    metric('music.lastfm_duration_ms', performance.now() - startedAt, { outcome });
  }
};
