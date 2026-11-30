import { FOOTER_LINKS, ROUTES, SITE } from '#lib/config/index.ts';
import { PROJECTS } from '#lib/data/projects.ts';
import type { RequestHandler } from './$types';

export const prerender = true;

export const GET: RequestHandler = () => {
  const pages = Object.values(ROUTES)
    .filter((route) => !route.noindex)
    .map(
      ({ title, canonicalPath, description }) =>
        `- [${title}](${SITE.origin}${canonicalPath}): ${description}`
    );
  const projects = PROJECTS.map(
    ({ name, url, description }) => `- [${name}](${url}): ${description}`
  );
  const links = FOOTER_LINKS.filter(({ href }) => !href.startsWith('mailto:')).map(
    ({ label, href }) => `- [${label}](${new URL(href, SITE.origin)})`
  );

  return new Response(
    [
      `# ${SITE.fullName} (${SITE.handle})`,
      '',
      `> ${ROUTES['/'].description}`,
      '',
      '## Pages',
      '',
      ...pages,
      '',
      '## Projects',
      '',
      ...projects,
      '',
      '## Links',
      '',
      ...links,
      `- [Writing blog](${SITE.writingUrl})`,
      `- [Writing RSS feed](${SITE.writingUrl}/rss.xml)`,
      `- [Last.fm](${SITE.lastfmUrl})`,
      `- [Sitemap](${SITE.origin}/sitemap.xml)`,
      '',
    ].join('\n'),
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } }
  );
};
