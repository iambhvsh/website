import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { ROUTES } from '#lib/config/routes.ts';
import { SITE } from '#lib/config/site.ts';
import { FAVORITE_ARTISTS, MUSIC_CATEGORIES, MUSIC_PREFERENCES } from '#lib/data/playlist.ts';

interface SchemaNode {
  '@type': string;
  '@id'?: string;
  url?: string;
  name?: string;
  description?: string;
  mainEntity?: SchemaNode | SchemaNode[];
  itemListElement?: { position: number; item: SchemaNode }[];
  track?: SchemaNode;
  numTracks?: number;
}

const output = '.vercel/output/static';
const sitemap = await readFile(`${output}/sitemap.xml`, 'utf8');
const urls = Array.from(sitemap.matchAll(/<loc>([^<]+)<\/loc>/g), ([, url]) => new URL(url));

test('sitemap lists every canonical public page', () => {
  const canonicalUrls = Object.values(ROUTES)
    .filter((route) => !route.noindex)
    .map(({ canonicalPath }) => new URL(canonicalPath, SITE.origin).href);
  assert.deepEqual(urls.map((url) => url.href).sort(), canonicalUrls.sort());
  assert.ok(urls.every((url) => !/^\/api(?:\/|$)/.test(url.pathname)));
});

test('crawler files advertise all public pages and exclude API routes', async () => {
  const [robots, index] = await Promise.all(
    ['robots.txt', 'llms.txt'].map((file) => readFile(`${output}/${file}`, 'utf8'))
  );
  assert.match(robots, /^User-agent: \*$/m);
  assert.match(robots, /^Allow: \/$/m);
  assert.match(robots, /^Disallow: \/api\$$/m);
  assert.match(robots, /^Disallow: \/api\/$/m);
  assert.ok(robots.includes(`Sitemap: ${SITE.origin}/sitemap.xml`));
  for (const url of urls) {
    assert.ok(index.includes(`](${url.href}): `), `Missing text index entry for ${url.pathname}`);
  }
  assert.doesNotMatch(index, /\]\(https:\/\/iambhvsh\.in\/api(?:[)/])/);
});

for (const url of urls) {
  test(`static HTML for ${url.pathname}`, async () => {
    const name = url.pathname.slice(1) || 'index';
    const html = await readFile(`${output}/${name}.html`, 'utf8');
    const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1];
    assert.ok(main);
    const content = main.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
    assert.match(content, /<h1\b/);
    assert.match(content, /<h2\b[^>]*>[^<]+<\/h2>/);
    assert.match(content, /<p\b[^>]*>[^<]+/);
    assert.ok(html.includes(`rel="canonical" href="${url.href}"`));
    assert.match(html, /<link rel="icon" href="\/favicon-mark-32\.png\?v=\d+"/);
    const titles = [...html.matchAll(/<title(?:\s[^>]*)?>([^<]*)<\/title>/g)];
    assert.equal(titles.length, 1);
    const title = titles[0][1];
    assert.ok(title);
    assert.ok(html.includes(`property="og:title" content="${title}"`));
    const schemas = [
      ...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g),
    ].map(([, schema]) => JSON.parse(schema) as { '@graph': SchemaNode[] });
    const pageId = `${url.href}#${url.pathname === '/' ? 'profile' : 'webpage'}`;
    const pageNode = schemas
      .flatMap((schema) => schema['@graph'])
      .find((node) => node['@id'] === pageId);
    assert.equal(pageNode?.url, url.href);
    assert.equal(
      schemas.some((schema) => schema['@graph'].some((node) => node['@type'] === 'ProfilePage')),
      url.pathname === '/'
    );
    assert.equal(html.includes('noindex, nofollow'), false);
    assert.doesNotMatch(html, /iambhvsh\/ytdl|ytdl\.iambhvsh\.in/i);
    assert.doesNotMatch(html, /\s+on(?:error|load)="this\.__e=event"/);
    if (url.pathname === '/') {
      const links = new Set(
        Array.from(content.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g), ([, href]) => href)
      );
      for (const page of urls.filter(({ pathname }) => pathname !== '/')) {
        assert.ok(links.has(page.pathname), `Missing home link to ${page.pathname}`);
      }
      const profile = schemas.find((schema) =>
        schema['@graph'].some((node) => node['@type'] === 'ProfilePage')
      );
      assert.ok(profile?.['@graph'].some((node) => node['@type'] === 'Person'));
    }
    if (url.pathname === '/writing') {
      const [, postsHtml] = html.split('id="posts-list"');
      assert.match(postsHtml, /href="https:\/\/writing\.iambhvsh\.in\/[a-z0-9][^"]+"/i);
      assert.match(postsHtml, /<h3\b[^>]*>[^<]+<\/h3>/);
    }
    if (url.pathname === '/music') {
      const [nowPlayingHtml, favoritesHtml] = html.split('id="favorites"');
      const tracks = MUSIC_CATEGORIES.flatMap((category) => category.tracks);
      assert.equal(pageNode?.['@type'], 'CollectionPage');
      assert.ok(Array.isArray(pageNode.mainEntity));
      const artists = pageNode.mainEntity.find((node) => node['@id'] === `${url.href}#artists`);
      const favorites = pageNode.mainEntity.find((node) => node['@id'] === `${url.href}#favorites`);
      assert.ok(content.includes(MUSIC_PREFERENCES));
      assert.equal(artists?.['@type'], 'ItemList');
      assert.equal(artists.description, MUSIC_PREFERENCES);
      assert.deepEqual(
        artists.itemListElement?.map(({ item }) => [item['@type'], item.name, item.description]),
        FAVORITE_ARTISTS.map(({ name, note }) => ['Person', name, note])
      );
      assert.equal(favorites?.['@type'], 'MusicPlaylist');
      assert.equal(favorites.numTracks, tracks.length);
      assert.deepEqual(
        favorites.track?.itemListElement?.map(({ position, item }) => [
          position,
          item['@type'],
          item.name,
          item.url,
        ]),
        tracks.map(({ title, appleMusicUrl }, index) => [
          index + 1,
          'MusicRecording',
          title,
          appleMusicUrl,
        ])
      );
      assert.ok(nowPlayingHtml.includes('Open on Apple Music'));
      assert.ok(nowPlayingHtml.includes('href="https://music.apple.com/'));
      const appleMusicLinks = [
        ...favoritesHtml.matchAll(/href="(https:\/\/music\.apple\.com\/[^"]+\?i=\d+)"/g),
      ].map(([, href]) => href);
      assert.deepEqual(
        appleMusicLinks,
        tracks.map((track) => track.appleMusicUrl)
      );
      assert.equal(
        [...favoritesHtml.matchAll(/aria-label="Play /g)].length,
        tracks.filter((track) => track.previewUrl).length
      );
      assert.equal(
        [...favoritesHtml.matchAll(/<img\b/g)].length,
        tracks.filter((track) => track.artworkUrl).length
      );
    }
  });
}

test('theme bootstrap is allowed by the prerendered CSP', async () => {
  const html = await readFile(`${output}/index.html`, 'utf8');
  const policy = html.match(/http-equiv="content-security-policy" content="([^"]+)"/i)?.[1];
  const bootstrap = html.match(/<script id="theme-bootstrap">([\s\S]*?)<\/script>/)?.[1];
  assert.ok(policy);
  assert.ok(bootstrap);
  const hash = createHash('sha256').update(bootstrap).digest('base64');
  assert.ok(policy.includes(`'sha256-${hash}'`));
  assert.ok(!policy.includes("'unsafe-hashes'"));
});

async function createServer(env: Record<string, string>) {
  // Load the generated SvelteKit server without opening a network port.
  const serverModule = '../.svelte-kit/output/server/index.js';
  const manifestModule = '../.svelte-kit/output/server/manifest.js';
  const { Server } = await import(serverModule);
  const { manifest } = await import(manifestModule);
  const server = new Server(manifest);
  await server.init({ env });
  return server;
}

test('unknown route has an HTTP 404 and noindex', async () => {
  const server = await createServer({});
  const response: Response = await server.respond(
    new Request('https://iambhvsh.in/missing-page'),
    {}
  );
  const html = await response.text();
  assert.equal(response.status, 404);
  assert.match(html, /<title>Page Not Found - Bhavesh Patil<\/title>/);
  assert.match(html, /<meta name="robots" content="noindex, nofollow"/);
});

function scrobbleRow(title: string, live = false) {
  return `<tr class="chartlist-row" data-scrobble-row data-timestamp="1796130780">
    <td class="chartlist-image"><img src="https://lastfm-img.freetls.fastly.net/i/u/64s/cover.jpg" alt="Album"></td>
    <td class="chartlist-name"><a href="/music/Artist/_/Track">${title}</a></td>
    <td class="chartlist-artist"><a href="/music/Artist">Artist</a></td>
    <td class="chartlist-timestamp">${live ? '<span class="chartlist-now-scrobbling">Scrobbling now</span>' : ''}</td>
  </tr>`;
}

test('music endpoint reads the public profile and caches successful responses', async (t) => {
  const server = await createServer({});
  const upstream = t.mock.method(globalThis, 'fetch', async (input: string, init: RequestInit) => {
    assert.equal(input, `${SITE.lastfmUrl}/partial/recenttracks`);
    assert.equal(init.credentials, 'omit');
    return new Response(`<table><tbody>
      ${scrobbleRow('Song &amp; Dance', true)}
      ${scrobbleRow('Previous Track')}
      ${scrobbleRow('Older Track')}
    </tbody></table>`);
  });

  const response: Response = await server.respond(new Request('https://iambhvsh.in/api/music'), {});
  assert.equal(response.status, 200);
  assert.match(response.headers.get('cache-control') ?? '', /s-maxage=10/);
  assert.equal(response.headers.get('x-robots-tag'), 'noindex');
  const activity = await response.json();
  assert.equal(activity.nowPlaying.name, 'Song & Dance');
  assert.equal(activity.nowPlaying.artist, 'Artist');
  assert.equal(activity.nowPlaying.album, 'Album');
  assert.equal(activity.nowPlaying.url, 'https://www.last.fm/music/Artist/_/Track');
  assert.match(activity.nowPlaying.artworkUrl, /cover\.jpg$/);
  assert.equal(activity.nowPlaying.isLive, true);
  assert.equal(activity.nowPlaying.date, '');
  assert.equal(activity.lastPlayed.name, 'Previous Track');
  assert.equal(activity.lastPlayed.isLive, false);
  assert.equal(activity.lastPlayed.date, new Date(1796130780 * 1000).toISOString());
  assert.equal(upstream.mock.callCount(), 1);
});

test('music endpoint returns only the last played track when idle', async (t) => {
  const server = await createServer({});
  t.mock.method(
    globalThis,
    'fetch',
    async () => new Response(`<table><tbody>${scrobbleRow('Last Track')}</tbody></table>`)
  );

  const response: Response = await server.respond(new Request('https://iambhvsh.in/api/music'), {});
  assert.equal(response.status, 200);
  const activity = await response.json();
  assert.equal(activity.nowPlaying, null);
  assert.equal(activity.lastPlayed.name, 'Last Track');
});

test('music endpoint falls back to recent tracks on the public profile after a 406', async (t) => {
  const server = await createServer({});
  const upstream = t.mock.method(globalThis, 'fetch', async (input: string) => {
    if (input === `${SITE.lastfmUrl}/partial/recenttracks`) {
      return new Response(null, { status: 406 });
    }
    assert.equal(input, SITE.lastfmUrl);
    return new Response(`<html><body>
      <table><tbody>${scrobbleRow('Unrelated track', true)}</tbody></table>
      <section id="recent-tracks-section"><table><tbody>
        ${scrobbleRow('Current track', true)}
        ${scrobbleRow('Last track')}
      </tbody></table></section>
    </body></html>`);
  });

  const response: Response = await server.respond(new Request('https://iambhvsh.in/api/music'), {});
  assert.equal(response.status, 200);
  const activity = await response.json();
  assert.equal(activity.nowPlaying.name, 'Current track');
  assert.equal(activity.lastPlayed.name, 'Last track');
  assert.deepEqual(
    upstream.mock.calls.map(({ arguments: [url] }) => url),
    [`${SITE.lastfmUrl}/partial/recenttracks`, SITE.lastfmUrl]
  );
});

test('music endpoint treats unexpected upstream HTML as unavailable', async (t) => {
  const server = await createServer({});
  const upstream = t.mock.method(
    globalThis,
    'fetch',
    async () => new Response('<html><title>Client Challenge</title></html>')
  );

  const response: Response = await server.respond(new Request('https://iambhvsh.in/api/music'), {});
  assert.equal(response.status, 502);
  assert.equal(response.headers.get('cache-control'), 'no-store');
  assert.equal(upstream.mock.callCount(), 2);
});

test('music endpoint does not cache upstream rate limits', async (t) => {
  const upstream = t.mock.method(
    globalThis,
    'fetch',
    async () => new Response(null, { status: 429 })
  );
  const configured = await createServer({});
  const rateLimited: Response = await configured.respond(
    new Request('https://iambhvsh.in/api/music'),
    {}
  );
  assert.equal(rateLimited.status, 429);
  assert.equal(rateLimited.headers.get('cache-control'), 'no-store');
  assert.equal((await rateLimited.json()).rateLimited, true);
  assert.equal(upstream.mock.callCount(), 1);
});
