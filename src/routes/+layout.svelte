<script lang="ts">
  import { browser, dev } from '$app/env';
  import { afterNavigate, onNavigate } from '$app/navigation';
  import { page } from '$app/state';
  import { inject, pageview } from '@vercel/analytics';
  import '@fontsource-variable/google-sans-flex';
  import '../styles/tokens.css';
  import '../styles/typography.css';
  import '../styles/base.css';
  import '../styles/layout.css';
  import '../styles/transitions.css';
  import { NOT_FOUND_ROUTE, ROUTES, ROUTE_ORDER } from '#lib/config/index.ts';
  import { Footer, Header } from '#lib/features/shell/index.ts';
  import Seo from '#lib/features/shell/Seo.svelte';
  import type { LayoutProps } from './$types';

  let { children }: LayoutProps = $props();
  const route = $derived(
    page.status < 400 ? (ROUTES[page.url.pathname] ?? NOT_FOUND_ROUTE) : NOT_FOUND_ROUTE
  );

  const analyticsEnabled =
    browser && !dev && !['localhost', '127.0.0.1', '[::1]'].includes(location.hostname);
  if (analyticsEnabled) {
    inject(
      {
        mode: 'production',
        framework: 'sveltekit',
        disableAutoTrack: true,
        basePath: import.meta.env.VITE_VERCEL_OBSERVABILITY_BASEPATH,
      },
      import.meta.env.VITE_VERCEL_OBSERVABILITY_CLIENT_CONFIG
    );
  }

  afterNavigate(({ from, to }) => {
    if (analyticsEnabled && to?.route.id && from?.url.pathname !== to.url.pathname) {
      pageview({ route: to.route.id, path: to.url.pathname });
    }
    if (from && to && from.url.pathname !== to.url.pathname && !to.url.hash) {
      document.getElementById('top')?.focus({ preventScroll: true });
    }
  });

  onNavigate((navigation) => {
    const root = document.documentElement;
    if (
      !document.startViewTransition ||
      root.classList.contains('theme-switching') ||
      !navigation.to ||
      navigation.from?.url.pathname === navigation.to.url.pathname ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    )
      return;

    const next = ROUTES[navigation.to.url.pathname] ?? NOT_FOUND_ROUTE;
    root.dataset.navDir = ROUTE_ORDER[next.id] >= ROUTE_ORDER[route.id] ? 'forward' : 'backward';
    root.classList.add('vt-active');

    return new Promise<void>((resolve) => {
      const transition = document.startViewTransition(async () => {
        resolve();
        await navigation.complete;
      });
      void transition.finished
        .catch(() => {})
        .finally(() => {
          root.classList.remove('vt-active');
        });
    });
  });
</script>

<Seo {route} writingPosts={page.data.posts} />

<div class="page-shell">
  <a href="#top" class="skip-link label">Skip to main content</a>
  <Header activeSection={route.navId} />
  <main id="top" tabindex="-1" class="wrap" class:subpage={route.id !== 'home'}>
    {@render children()}
  </main>
  <Footer />
</div>

<style>
  .page-shell {
    min-height: 100vh;
    min-height: 100svh;
    display: flex;
    flex-direction: column;
  }

  main {
    flex: 1;
    width: 100%;
  }

  main:focus {
    outline: none;
  }

  :global(:root.vt-active) main {
    view-transition-name: route-main;
  }

  main.subpage {
    padding-top: 0;
  }
</style>
