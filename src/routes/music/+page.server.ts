import { LASTFM_API_KEY } from '$app/env/private';
import { fetchLastFmLatestTrack } from '#lib/server/lastfm.ts';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
  if (!LASTFM_API_KEY) return { snapshot: null };
  try {
    const track = await fetchLastFmLatestTrack(LASTFM_API_KEY, 2500);
    return { snapshot: { track, capturedAt: new Date().toISOString() } };
  } catch {
    // The static artist and track lists remain available without Last.fm.
    return { snapshot: null };
  }
};
