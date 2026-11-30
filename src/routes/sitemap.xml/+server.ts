import { ROUTES, SITE } from '#lib/config/index.ts';
import type { RequestHandler } from './$types';

export const prerender = true;

export const GET: RequestHandler = () => {
  const entries = Object.values(ROUTES)
    .filter((route) => !route.noindex)
    .map((route) => `  <url><loc>${SITE.origin}${route.canonicalPath}</loc></url>`)
    .join('\n');

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } }
  );
};
