import type { FooterLink, NavItem } from '$lib/types';

export const NAV_ITEMS: readonly NavItem[] = [
  { label: 'About', href: '/about', sectionId: 'about' },
  { label: 'Work', href: '/work', sectionId: 'work' },
  { label: 'Writing', href: '/writing', sectionId: 'writing' },
  { label: 'Music', href: '/music', sectionId: 'music' },
  { label: 'Mac', href: '/mac', sectionId: 'mac' },
  { label: 'Phone', href: '/phone', sectionId: 'phone' },
];

export const SCROLL_SPY_SECTIONS = [
  'top',
  'about',
  'stack',
  'work',
  'writing',
  'now',
  'devices',
  'interests',
  'sponsor',
  'links',
] as const;

export const SCROLL_SPY_ALIASES: Record<string, string> = {
  top: '',
  stack: 'about',
  devices: 'now',
  interests: 'now',
  sponsor: 'now',
};

export const FOOTER_LINKS: readonly FooterLink[] = [
  { label: 'GitHub', href: 'https://github.com/iambhvsh', external: true },
  { label: 'Sponsor', href: '/#sponsor' },
  { label: 'Email', href: 'mailto:iambhvsh@proton.me' },
  { label: 'Résumé', href: 'https://iambhvsh.in/resume' },
  { label: 'Writing', href: 'https://writing.iambhvsh.in', external: true },
];
