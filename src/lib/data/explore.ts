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
    summary: 'My background, development tools, and interests.',
    icon: PersonIcon,
    span: 'wide',
  },
  {
    title: 'Work',
    href: '/work',
    summary: 'Selected web and Android projects.',
    icon: GridViewIcon,
    span: 'narrow',
  },
  {
    title: 'Writing',
    href: '/writing',
    summary: 'Notes on Swift, interface design, and software development.',
    icon: EditNoteIcon,
    span: 'narrow',
  },
  {
    title: 'Music',
    href: '/music',
    summary: 'Recent listening, favorite artists, and track previews.',
    icon: MusicNoteIcon,
    span: 'wide',
  },
  {
    title: 'Mac',
    href: '/mac',
    summary: 'My MacBook Air M5 and the apps I use on it.',
    icon: LaptopMacIcon,
    span: 'half',
    preview: '/media/macbook.webp',
  },
  {
    title: 'Phone',
    href: '/phone',
    summary: 'My Motorola Edge 50 Fusion, running PixelOS.',
    icon: SmartphoneIcon,
    span: 'half',
    preview: '/media/phone.webp',
  },
];
