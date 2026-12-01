import { LastFmFetchError } from '#lib/api/lastfm.ts';
import { fetchLastFmActivity } from '#lib/server/lastfm.ts';
import { metric } from '@vercel/functions';
import type { RequestHandler } from './$types';

export const prerender = false;

const UNCACHED_HEADERS = { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' };

/** Expose listening activity from the public Last.fm profile. */
export const GET: RequestHandler = async ({ request }) => {
  const startedAt = performance.now();
  let outcome = 'success';
  try {
    const activity = await fetchLastFmActivity(10000, request.signal);
    return Response.json(activity, {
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
        error: rateLimited ? 'Last.fm rate limit exceeded' : 'Failed to fetch listening activity',
        rateLimited,
      },
      { status: rateLimited ? 429 : 502, headers: UNCACHED_HEADERS }
    );
  } finally {
    metric('music.lastfm_fetch', 1, { outcome });
    metric('music.lastfm_duration_ms', performance.now() - startedAt, { outcome });
  }
};
