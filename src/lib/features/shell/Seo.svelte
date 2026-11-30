<script lang="ts">
  import { SITE, type RouteMeta } from '#lib/config/index.ts';
  import type { WritingPost } from '#lib/types/index.ts';
  import { buildRouteSchema } from '#lib/utils/seo.ts';

  let { route, writingPosts }: { route: RouteMeta; writingPosts?: readonly WritingPost[] } =
    $props();
  const canonical = $derived(SITE.origin + route.canonicalPath);
  const schema = $derived(buildRouteSchema(route, canonical, writingPosts));
</script>

<svelte:head>
  {#key route.canonicalPath}
    <link rel="icon" href="/favicon-mark-32.png?v=2" type="image/png" sizes="32x32" />
  {/key}
  {#if route.id === 'home'}
    <link
      rel="preload"
      as="image"
      href="/media/portrait.jpg"
      fetchpriority="high"
      referrerpolicy="no-referrer"
    />
  {:else if route.id === 'music'}
    <link rel="preconnect" href="https://is1-ssl.mzstatic.com" />
  {/if}
  <title>{route.title}</title>
  <meta name="description" content={route.description} />
  <meta
    name="robots"
    content={route.noindex
      ? 'noindex, nofollow'
      : 'index, follow, max-snippet:-1, max-image-preview:large'}
  />
  <link rel="canonical" href={canonical} />
  <meta property="og:title" content={route.title} />
  <meta property="og:description" content={route.description} />
  <meta property="og:url" content={canonical} />
  <meta property="og:type" content={route.id === 'home' ? 'profile' : 'website'} />
  <meta name="twitter:title" content={route.title} />
  <meta name="twitter:description" content={route.description} />
  {#if schema}
    {@html `<script type="application/ld+json">${JSON.stringify(schema).replace(/</g, '\\u003c')}</script>`}
  {/if}
</svelte:head>
