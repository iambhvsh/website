import { DOMParser } from '@xmldom/xmldom';
import { fetchWritingFeed, parseWritingPosts } from '#lib/api/feed.ts';
import snapshot from '#lib/server/writing.json';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
  try {
    const xml = await fetchWritingFeed();
    const posts = parseWritingPosts(new DOMParser().parseFromString(xml, 'text/xml'));
    if (posts.length) return { posts };
  } catch {
    // Keep the published post links available when the feed is unreachable during a build.
  }
  return { posts: snapshot };
};
