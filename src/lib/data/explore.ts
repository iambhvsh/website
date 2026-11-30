import type { ExploreItem } from '#lib/types/index.ts';
import EditNoteIcon from '~icons/material-symbols/edit-note-rounded';
import GridViewIcon from '~icons/material-symbols/grid-view-outline-rounded';
import LaptopMacIcon from '~icons/material-symbols/laptop-mac-outline-rounded';
import MusicNoteIcon from '~icons/material-symbols/music-note-rounded';
import PersonIcon from '~icons/material-symbols/person-outline-rounded';
import SmartphoneIcon from '~icons/material-symbols/smartphone-outline';

export const EXPLORE_ITEMS: readonly ExploreItem[] = [
  {
    title: 'About',
    href: '/about',
    summary: 'Who I am, the stack I build with, devices I carry and the things I care about.',
    cta: 'About me',
    icon: PersonIcon,
    span: 'wide',
    surface: 'primary',
  },
  {
    title: 'Work',
    href: '/work',
    summary:
      'Selected web and Android projects I have built, from interfaces to offline-first apps.',
    cta: 'See projects',
    icon: GridViewIcon,
    span: 'narrow',
    surface: 'secondary',
  },
  {
    title: 'Writing',
    href: '/writing',
    summary: 'Essays and notes on design, software, interfaces and building thoughtful systems.',
    cta: 'Read writing',
    icon: EditNoteIcon,
    span: 'narrow',
    surface: 'surface',
  },
  {
    title: 'Music',
    href: '/music',
    summary: 'What is playing right now alongside my favorite tracks and previews.',
    cta: 'Open music',
    icon: MusicNoteIcon,
    span: 'wide',
    surface: 'tertiary',
  },
  {
    title: 'Mac',
    href: '/mac',
    summary: 'My primary MacBook Air workstation and the macOS apps I rely on every day.',
    cta: 'Mac setup',
    icon: LaptopMacIcon,
    span: 'half',
    surface: 'surface',
    preview: '/media/macbook.webp',
  },
  {
    title: 'Phone',
    href: '/phone',
    summary: 'My daily Android driver and the mobile apps I use and build for.',
    cta: 'Phone setup',
    icon: SmartphoneIcon,
    span: 'half',
    surface: 'surface',
    preview: '/media/phone.webp',
  },
];
