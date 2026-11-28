import { flushSync } from 'svelte';
import { NOT_FOUND_ROUTE, ROUTE_ORDER, ROUTES, type RouteMatch } from '$lib/config';

export type { RouteId, RouteMatch } from '$lib/config';

function normalizePath(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  let trimmed = pathname;
  while (trimmed.length > 1 && trimmed.endsWith('/')) {
    trimmed = trimmed.slice(0, -1);
  }
  return trimmed || '/';
}

function resolveRoute(pathname: string): RouteMatch {
  const path = normalizePath(pathname);
  const matched = ROUTES[path] ?? NOT_FOUND_ROUTE;
  return { ...matched, path };
}

function scrollAfterNavigation(hash: string) {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  if (hash) {
    const targetId = hash.slice(1);
    window.requestAnimationFrame(() => {
      const target = document.getElementById(targetId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
    return;
  }

  window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
}

type ViewTransitionHandle = {
  finished: Promise<void>;
  skipTransition?: () => void;
};

class RouterStore {
  current = $state<RouteMatch>(
    typeof window !== 'undefined'
      ? resolveRoute(window.location.pathname)
      : { ...ROUTES['/'], path: '/' }
  );

  private activeTransition: ViewTransitionHandle | undefined;

  private commitRoute(nextPath: string, hash: string) {
    const nextRoute = resolveRoute(nextPath);
    const routeChanged = nextRoute.id !== this.current.id || nextRoute.path !== this.current.path;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const doc =
      typeof document !== 'undefined'
        ? (document as Document & {
            startViewTransition?: (cb: () => void) => ViewTransitionHandle;
          })
        : undefined;

    if (routeChanged && doc?.startViewTransition && !prefersReduced) {
      try {
        this.activeTransition?.skipTransition?.();
        doc.documentElement.dataset.navDir =
          ROUTE_ORDER[nextRoute.id] >= ROUTE_ORDER[this.current.id] ? 'forward' : 'backward';
        doc.documentElement.classList.add('vt-active');
        const transition = doc.startViewTransition(() => {
          flushSync(() => {
            this.current = nextRoute;
          });
          scrollAfterNavigation(hash);
        });
        this.activeTransition = transition;
        void transition.finished
          .catch(() => {})
          .finally(() => {
            if (this.activeTransition === transition) {
              this.activeTransition = undefined;
              doc.documentElement.classList.remove('vt-active');
            }
          });
        return;
      } catch {
        doc.documentElement.classList.remove('vt-active');
      }
    }

    this.current = nextRoute;
    scrollAfterNavigation(hash);
  }

  navigate(to: string, options: { replace?: boolean } = {}) {
    if (typeof window === 'undefined') return;

    const url = new URL(to, window.location.origin);
    const nextPath = normalizePath(url.pathname);
    const nextFull = `${nextPath}${url.search}${url.hash}`;
    const currentFull = `${normalizePath(window.location.pathname)}${window.location.search}${window.location.hash}`;

    if (nextFull !== currentFull) {
      if (options.replace) {
        window.history.replaceState({}, '', nextFull);
      } else {
        window.history.pushState({}, '', nextFull);
      }
    }

    this.commitRoute(nextPath, url.hash);
  }

  listen(): () => void {
    if (typeof window === 'undefined' || typeof document === 'undefined') {
      return () => {};
    }

    const onPopState = () => {
      this.commitRoute(window.location.pathname, window.location.hash);
    };

    const onDocumentClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const target = event.target;
      let el: Element | null = null;
      if (target instanceof Element) {
        el = target;
      } else if (target instanceof Node) {
        el = target.parentElement;
      }
      if (!el) return;

      const anchor = el.closest('a[href]');
      if (!(anchor instanceof HTMLAnchorElement)) return;
      if (anchor.target === '_blank' || anchor.hasAttribute('download')) return;

      const href = anchor.getAttribute('href');
      if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:')) {
        return;
      }

      const url = new URL(anchor.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (
        url.pathname === '/resume' ||
        url.pathname === '/resume.pdf' ||
        url.pathname.startsWith('/media/')
      )
        return;

      event.preventDefault();
      this.navigate(`${url.pathname}${url.search}${url.hash}`);
    };

    window.addEventListener('popstate', onPopState);
    document.addEventListener('click', onDocumentClick);

    return () => {
      window.removeEventListener('popstate', onPopState);
      document.removeEventListener('click', onDocumentClick);
    };
  }
}

export const router = new RouterStore();
