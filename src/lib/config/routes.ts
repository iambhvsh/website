type RouteId = 'home' | 'about' | 'work' | 'writing' | 'music' | 'mac' | 'phone' | 'not-found';

export interface RouteMeta {
  id: RouteId;
  navId: string;
  title: string;
  description: string;
  canonicalPath: string;
  noindex?: boolean;
}

export const ROUTES: Record<string, RouteMeta> = {
  '/': {
    id: 'home',
    navId: '',
    title: 'Bhavesh Patil',
    description:
      'Bhavesh Patil (iambhvsh) studies IT in Chhatrapati Sambhajinagar, India and builds websites, Android apps, and developer tools.',
    canonicalPath: '/',
  },
  '/about': {
    id: 'about',
    navId: 'about',
    title: 'About - Bhavesh Patil',
    description:
      'What Bhavesh Patil studies, which tools and devices he uses, and what he likes outside of coding.',
    canonicalPath: '/about',
  },
  '/work': {
    id: 'work',
    navId: 'work',
    title: 'Work - Bhavesh Patil',
    description:
      'Web and Android projects by Bhavesh Patil, including Tide, a social network, and Shelf, an offline bookmark app.',
    canonicalPath: '/work',
  },
  '/writing': {
    id: 'writing',
    navId: 'writing',
    title: 'Writing - Bhavesh Patil',
    description:
      'Bhavesh Patil’s notes on learning Swift and SwiftUI, along with posts on software and design.',
    canonicalPath: '/writing',
  },
  '/music': {
    id: 'music',
    navId: 'music',
    title: 'Music - Bhavesh Patil',
    description:
      'See what Bhavesh Patil is listening to, follow synced lyrics, and play previews of his favorite songs.',
    canonicalPath: '/music',
  },
  '/mac': {
    id: 'mac',
    navId: 'mac',
    title: 'Mac - Bhavesh Patil',
    description:
      'Bhavesh Patil’s MacBook Air M5 and the Mac apps he uses for coding, browsing, and music.',
    canonicalPath: '/mac',
  },
  '/phone': {
    id: 'phone',
    navId: 'phone',
    title: 'Phone - Bhavesh Patil',
    description:
      'Bhavesh Patil’s Motorola Edge 50 Fusion runs PixelOS. See the Android apps he uses, including ones he built.',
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
