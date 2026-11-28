import type { RouteMatch } from '$lib/config';
import { PROJECTS } from '$lib/data';

const ORIGIN = 'https://iambhvsh.in';
const ROUTE_LD_ID = 'route-jsonld';

function setMeta(attr: 'name' | 'property', key: string, content: string) {
  const el = document.querySelector(`meta[${attr}="${key}"]`);
  if (el) el.setAttribute('content', content);
}

function buildRouteSchema(route: RouteMatch, canonicalUrl: string): Record<string, unknown> | null {
  if (route.noindex || route.id === 'home') return null;

  const pageLabel = route.title.replace(' - Bhavesh Patil', '');
  const breadcrumb = {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${ORIGIN}/` },
      { '@type': 'ListItem', position: 2, name: pageLabel, item: canonicalUrl },
    ],
  };

  const pageTypeMap: Record<string, string> = {
    about: 'AboutPage',
    work: 'CollectionPage',
    writing: 'CollectionPage',
    music: 'CollectionPage',
    mac: 'WebPage',
    phone: 'WebPage',
  };

  const pageNode: Record<string, unknown> = {
    '@type': pageTypeMap[route.id] ?? 'WebPage',
    url: canonicalUrl,
    name: route.title,
    description: route.description,
    isPartOf: { '@id': `${ORIGIN}/#website` },
    about: { '@id': `${ORIGIN}/#person` },
  };

  if (route.id === 'work') {
    pageNode.mainEntity = {
      '@type': 'ItemList',
      itemListElement: PROJECTS.map((project, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        item: {
          '@type': 'SoftwareSourceCode',
          name: project.name,
          description: project.description,
          programmingLanguage: project.stack,
          codeRepository: project.url,
          author: { '@id': `${ORIGIN}/#person` },
        },
      })),
    };
  }

  return {
    '@context': 'https://schema.org',
    '@graph': [pageNode, breadcrumb],
  };
}

function syncRouteJsonLd(route: RouteMatch, canonicalUrl: string) {
  const existing = document.getElementById(ROUTE_LD_ID);
  const schema = buildRouteSchema(route, canonicalUrl);
  if (!schema) {
    existing?.remove();
    return;
  }

  const script =
    existing instanceof HTMLScriptElement
      ? existing
      : Object.assign(document.createElement('script'), {
          id: ROUTE_LD_ID,
          type: 'application/ld+json',
        });

  script.textContent = JSON.stringify(schema);
  if (!existing) {
    document.head.appendChild(script);
  }
}

export function syncRouteSeo(route: RouteMatch) {
  if (typeof document === 'undefined') return;

  const canonicalUrl = `${ORIGIN}${route.canonicalPath}`;
  document.title = route.title;

  setMeta('name', 'description', route.description);
  setMeta(
    'name',
    'robots',
    route.noindex ? 'noindex, nofollow' : 'index, follow, max-snippet:-1, max-image-preview:large'
  );
  setMeta('property', 'og:title', route.title);
  setMeta('property', 'og:description', route.description);
  setMeta('property', 'og:url', canonicalUrl);
  setMeta('name', 'twitter:title', route.title);
  setMeta('name', 'twitter:description', route.description);

  const canonical = document.querySelector('link[rel="canonical"]');
  if (canonical) canonical.setAttribute('href', canonicalUrl);

  syncRouteJsonLd(route, canonicalUrl);
}
