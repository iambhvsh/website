export type RouteId =
  'home' | 'about' | 'work' | 'writing' | 'music' | 'mac' | 'phone' | 'not-found';

export interface RouteMeta {
  id: RouteId;
  navId: string;
  title: string;
  description: string;
  canonicalPath: string;
  noindex?: boolean;
}

export interface RouteMatch extends RouteMeta {
  path: string;
}

export const ROUTES: Record<string, RouteMeta> = {
  '/': {
    id: 'home',
    navId: '',
    title: 'Bhavesh Patil',
    description:
      'Bhavesh Patil (iambhvsh) is an IT student and software developer in Chhatrapati Sambhajinagar, India building web interfaces, Android apps, developer tools, and small systems.',
    canonicalPath: '/',
  },
  '/about': {
    id: 'about',
    navId: 'about',
    title: 'About - Bhavesh Patil',
    description:
      'Background, technical stack (Svelte, TypeScript, React, Kotlin, Jetpack Compose), devices, and interests of Bhavesh Patil in Chhatrapati Sambhajinagar, India.',
    canonicalPath: '/about',
  },
  '/work': {
    id: 'work',
    navId: 'work',
    title: 'Work - Bhavesh Patil',
    description:
      'Open-source web interfaces, Android apps, and developer tools built by Bhavesh Patil (iambhvsh) using Svelte, TypeScript, Next.js, Kotlin, and Material Design 3.',
    canonicalPath: '/work',
  },
  '/writing': {
    id: 'writing',
    navId: 'writing',
    title: 'Writing - Bhavesh Patil',
    description:
      'Essays, technical notes, and posts on software engineering, web interfaces, SwiftUI, and design systems by Bhavesh Patil.',
    canonicalPath: '/writing',
  },
  '/music': {
    id: 'music',
    navId: 'music',
    title: 'Music - Bhavesh Patil',
    description:
      'Live Last.fm scrobbling activity, synced lyrics, favorite artists, and curated playlists by Bhavesh Patil.',
    canonicalPath: '/music',
  },
  '/playing': {
    id: 'music',
    navId: 'music',
    title: 'Music - Bhavesh Patil',
    description:
      'Live Last.fm scrobbling activity, synced lyrics, favorite artists, and curated playlists by Bhavesh Patil.',
    canonicalPath: '/music',
  },
  '/now': {
    id: 'music',
    navId: 'music',
    title: 'Music - Bhavesh Patil',
    description:
      'Live Last.fm scrobbling activity, synced lyrics, favorite artists, and curated playlists by Bhavesh Patil.',
    canonicalPath: '/music',
  },
  '/mac': {
    id: 'mac',
    navId: 'mac',
    title: 'Mac - Bhavesh Patil',
    description:
      'MacBook Air M5 specifications and the daily macOS development tools, browsers, and utilities used by Bhavesh Patil.',
    canonicalPath: '/mac',
  },
  '/phone': {
    id: 'phone',
    navId: 'phone',
    title: 'Phone - Bhavesh Patil',
    description:
      'Motorola Edge 50 Fusion setup, Android 16 PixelOS specs, and daily Android apps used and built by Bhavesh Patil.',
    canonicalPath: '/phone',
  },
};

export const ROUTE_ORDER: Record<RouteId, number> = {
  home: 0,
  about: 1,
  work: 2,
  writing: 3,
  music: 4,
  mac: 5,
  phone: 6,
  'not-found': 7,
};

export const NOT_FOUND_ROUTE: RouteMeta = {
  id: 'not-found',
  navId: '',
  title: 'Page Not Found - Bhavesh Patil',
  description: 'The requested page could not be found on iambhvsh.in.',
  canonicalPath: '/404',
  noindex: true,
};
