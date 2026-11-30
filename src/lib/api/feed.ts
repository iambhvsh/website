import { SITE } from '#lib/config/site.ts';
import type { WritingPost } from '#lib/types/index.ts';
import { createTimeoutSignal, sanitizeHttpsUrl } from '#lib/utils/index.ts';

interface FeedElement {
  textContent: string | null;
  getElementsByTagName(name: string): ArrayLike<FeedElement>;
  getAttribute(name: string): string | null;
}

const WRITING_HOST = new URL(SITE.writingUrl).hostname;
const dateFormatter = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
});

function readText(element: FeedElement, tag: string): string {
  return element.getElementsByTagName(tag)[0]?.textContent?.trim() ?? '';
}

export function parseWritingPosts(
  document: Pick<FeedElement, 'getElementsByTagName'>
): WritingPost[] {
  const posts = new Map<string, WritingPost>();
  for (const item of Array.from(document.getElementsByTagName('item'))) {
    const title = readText(item, 'title');
    const link = sanitizeHttpsUrl(readText(item, 'link'), [WRITING_HOST]);
    if (!title || !link || posts.has(link)) continue;

    const date = new Date(readText(item, 'pubDate'));
    const hasDate = !Number.isNaN(date.getTime());
    const enclosure = item.getElementsByTagName('enclosure')[0];
    const image = enclosure?.getAttribute('type')?.startsWith('image/')
      ? sanitizeHttpsUrl(enclosure.getAttribute('url'), [WRITING_HOST]) || undefined
      : undefined;
    const categories = Array.from(item.getElementsByTagName('category'), (node) =>
      node.textContent?.trim()
    ).filter((category): category is string => Boolean(category));

    posts.set(link, {
      title,
      description: readText(item, 'description'),
      link,
      publishedAt: hasDate ? date.toISOString() : undefined,
      formattedDate: hasDate ? dateFormatter.format(date) : '',
      categories: [...new Set(categories)].slice(0, 3),
      image,
    });
  }
  return [...posts.values()].sort((a, b) =>
    (b.publishedAt ?? '').localeCompare(a.publishedAt ?? '')
  );
}

export async function fetchWritingFeed(signal?: AbortSignal): Promise<string> {
  const request = createTimeoutSignal(4000, signal);
  try {
    const response = await fetch(`${SITE.writingUrl}/rss.xml`, {
      signal: request.signal,
      credentials: 'omit',
      referrerPolicy: 'no-referrer',
    });
    if (!response.ok) throw new Error(`RSS fetch failed with status ${response.status}`);
    return await response.text();
  } finally {
    request.cleanup();
  }
}

export async function fetchWritingPosts(signal?: AbortSignal): Promise<WritingPost[]> {
  const xml = await fetchWritingFeed(signal);
  return parseWritingPosts(new DOMParser().parseFromString(xml, 'text/xml'));
}
