import { SITE } from '#lib/config/site.ts';
import type { Project, ProjectCategory } from '#lib/types/index.ts';

export const PROJECT_CATEGORIES: readonly ProjectCategory[] = ['All', 'Web', 'Android'];

export const PROJECTS: readonly Project[] = [
  {
    name: 'Tide',
    tag: 'Web',
    category: 'Web',
    description: 'A social network for text posts, designed for phones and built with Svelte.',
    stack: 'Svelte',
    url: 'https://tide.iambhvsh.in/',
  },
  {
    name: 'Writing',
    tag: 'Web',
    category: 'Web',
    description:
      'My blog about design and code. It runs on SvelteKit and has search, RSS and automatic preview images for shared links.',
    stack: 'SvelteKit',
    url: SITE.writingUrl,
  },
  {
    name: 'Atlas',
    tag: 'Web',
    category: 'Web',
    description: 'A search API written in Python that keeps no state between requests.',
    stack: 'Python',
    url: 'https://github.com/iambhvsh/atlas',
  },
  {
    name: 'Walleee',
    tag: 'Web',
    category: 'Web',
    description: 'An app for browsing wallpapers made by artists and designers around the world.',
    stack: 'Wallpapers',
    url: 'https://github.com/iambhvsh/walleee',
  },
  {
    name: 'Shelf',
    tag: 'Android',
    category: 'Android',
    description:
      'An offline bookmark manager with link previews, collections, tags, reminders, and biometric locking.',
    stack: 'Android',
    url: 'https://github.com/iambhvsh/shelf',
  },
  {
    name: 'Theia',
    tag: 'Android',
    category: 'Android',
    description:
      'You can set Theia as your default Android assistant. It transcribes speech on your phone and reads its replies aloud.',
    stack: 'Android',
    url: 'https://github.com/iambhvsh/theia',
  },
  {
    name: 'Outflow',
    tag: 'Android',
    category: 'Android',
    description:
      'An offline expense tracker with a spending dashboard and no analytics. Built with Material 3 Expressive.',
    stack: 'Material 3 Expressive',
    url: 'https://github.com/iambhvsh/outflow',
  },
];
