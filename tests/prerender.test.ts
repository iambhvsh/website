import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { MUSIC_CATEGORIES } from '#lib/data/playlist.ts';

const output = '.vercel/output/static';
const sitemap = await readFile(`${output}/sitemap.xml`, 'utf8');
const urls = Array.from(sitemap.matchAll(/<loc>([^<]+)<\/loc>/g), ([, url]) => new URL(url));

test('sitemap lists at least one page', () => {
  assert.ok(urls.length > 0);
  assert.ok(urls.every((url) => !/^\/api(?:\/|$)/.test(url.pathname)));
});

for (const url of urls) {
  test(`static HTML for ${url.pathname}`, async () => {
    const name = url.pathname.slice(1) || 'index';
    const html = await readFile(`${output}/${name}.html`, 'utf8');
    assert.match(html, /<main\b[^>]*>[\s\S]+?<h1\b/);
    assert.ok(html.includes(`rel="canonical" href="${url.href}"`));
    assert.match(html, /<link rel="icon" href="\/favicon-mark-32\.png\?v=\d+"/);
    const titles = [...html.matchAll(/<title(?:\s[^>]*)?>([^<]*)<\/title>/g)];
    assert.equal(titles.length, 1);
    const title = titles[0][1];
    assert.ok(title);
    assert.ok(html.includes(`property="og:title" content="${title}"`));
    const schemas = [
      ...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g),
    ].map(
      ([, schema]) =>
        JSON.parse(schema) as { '@graph': { '@type': string; '@id'?: string; url?: string }[] }
    );
    assert.ok(schemas.some((schema) => schema['@graph'].some((node) => node.url === url.href)));
    assert.equal(
      schemas.some((schema) => schema['@graph'].some((node) => node['@type'] === 'ProfilePage')),
      url.pathname === '/'
    );
    assert.equal(html.includes('noindex, nofollow'), false);
    assert.doesNotMatch(html, /iambhvsh\/ytdl|ytdl\.iambhvsh\.in/i);
    assert.doesNotMatch(html, /\s+on(?:error|load)="this\.__e=event"/);
    if (url.pathname === '/') {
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

test('music endpoint fetches Last.fm through the server and caches successful responses', async (t) => {
  const server = await createServer({ LASTFM_API_KEY: 'test-key' });
  const upstream = t.mock.method(globalThis, 'fetch', async (input: string) => {
    const url = new URL(input);
    assert.equal(url.hostname, 'ws.audioscrobbler.com');
    assert.equal(url.searchParams.get('api_key'), 'test-key');
    return Response.json({
      recenttracks: {
        track: [{ name: 'Track', artist: { '#text': 'Artist' }, '@attr': { nowplaying: 'true' } }],
      },
    });
  });

  const response: Response = await server.respond(new Request('https://iambhvsh.in/api/music'), {});
  const track = await response.json();
  assert.equal(response.status, 200);
  assert.match(response.headers.get('cache-control') ?? '', /s-maxage=10/);
  assert.equal(response.headers.get('x-robots-tag'), 'noindex');
  assert.equal(track.name, 'Track');
  assert.equal(track.artist, 'Artist');
  assert.equal(track.isLive, true);
  assert.equal(upstream.mock.callCount(), 1);
});

test('music endpoint does not cache upstream rate limits', async (t) => {
  const upstream = t.mock.method(
    globalThis,
    'fetch',
    async () => new Response(null, { status: 429 })
  );
  const configured = await createServer({ LASTFM_API_KEY: 'test-key' });
  const rateLimited: Response = await configured.respond(
    new Request('https://iambhvsh.in/api/music'),
    {}
  );
  assert.equal(rateLimited.status, 429);
  assert.equal(rateLimited.headers.get('cache-control'), 'no-store');
  assert.equal((await rateLimited.json()).rateLimited, true);
  assert.equal(upstream.mock.callCount(), 1);
});
