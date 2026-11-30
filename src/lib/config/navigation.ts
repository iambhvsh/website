import { SITE } from '#lib/config/site.ts';
import type { FooterLink, NavItem } from '#lib/types/index.ts';

export const NAV_ITEMS: readonly NavItem[] = [
  { label: 'About', href: '/about', sectionId: 'about' },
  { label: 'Work', href: '/work', sectionId: 'work' },
  { label: 'Writing', href: '/writing', sectionId: 'writing' },
  { label: 'Music', href: '/music', sectionId: 'music' },
  { label: 'Mac', href: '/mac', sectionId: 'mac' },
  { label: 'Phone', href: '/phone', sectionId: 'phone' },
];

export const FOOTER_LINKS: readonly FooterLink[] = [
  { label: 'GitHub', href: 'https://github.com/iambhvsh', external: true },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/iambhvsh', external: true },
  { label: 'Email', href: 'mailto:iambhvsh@proton.me' },
  { label: 'Résumé', href: '/resume.pdf' },
  { label: 'Writing', href: SITE.writingUrl, external: true },
];
