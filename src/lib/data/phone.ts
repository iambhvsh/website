import AccountBalanceWalletIcon from '~icons/material-symbols/account-balance-wallet-outline-rounded';
import BookmarksIcon from '~icons/material-symbols/bookmarks-outline-rounded';
import BuildIcon from '~icons/material-symbols/build-outline-rounded';
import CodeIcon from '~icons/material-symbols/code-rounded';
import LockIcon from '~icons/material-symbols/lock-outline';
import MusicNoteIcon from '~icons/material-symbols/music-note-rounded';
import PlayCircleIcon from '~icons/material-symbols/play-circle-outline-rounded';
import SendIcon from '~icons/material-symbols/send-outline-rounded';
import StorefrontIcon from '~icons/material-symbols/storefront-outline-rounded';
import type { DetailItem, SetupApp } from '#lib/types/index.ts';

export const PHONE_SPECS: readonly DetailItem[] = [
  { label: 'Device', value: 'Motorola Edge 50 Fusion' },
  { label: 'Chip', value: 'Snapdragon 7s Gen 2' },
  { label: 'Memory', value: '12 GB RAM' },
  { label: 'Storage', value: '256 GB' },
  { label: 'Operating system', value: 'Android 16, PixelOS' },
];

export const PHONE_APPS: readonly SetupApp[] = [
  {
    name: 'Shelf',
    category: 'Bookmarks',
    description:
      'My offline bookmark app for Android, with link previews, collections, tags, reminders, and biometric locking.',
    icon: BookmarksIcon,
    image: '/media/apps/shelf-400.webp',
    imageSrcset:
      '/media/apps/shelf-400.webp 400w, /media/apps/shelf-720.webp 720w, /media/apps/shelf-960.webp 960w',
    imageKind: 'banner',
    url: 'https://shelf.iambhvsh.in',
  },
  {
    name: 'Outflow',
    category: 'Finance',
    description:
      'An expense tracker with a spending dashboard. It uses Material 3 Expressive, works offline and collects no analytics.',
    icon: AccountBalanceWalletIcon,
    image: '/media/apps/outflow.webp',
    imageKind: 'icon',
    url: 'https://github.com/iambhvsh/outflow',
  },
  {
    name: 'Koda',
    category: 'Music',
    description: 'The music app I use on my phone.',
    icon: MusicNoteIcon,
    image: '/media/apps/koda-400.webp',
    imageSrcset:
      '/media/apps/koda-400.webp 400w, /media/apps/koda-720.webp 720w, /media/apps/koda-960.webp 960w',
    imageKind: 'banner',
    url: 'https://github.com/Ivorisnoob/Koda',
  },
  {
    name: 'Blip',
    category: 'Transfer',
    description: 'File transfers between my Android phone and Mac.',
    icon: SendIcon,
    image: '/media/apps/blip-400.webp',
    imageSrcset:
      '/media/apps/blip-400.webp 400w, /media/apps/blip-720.webp 720w, /media/apps/blip-960.webp 960w',
    imageKind: 'banner',
    url: 'https://blip.net',
  },
  {
    name: 'YouTube (Morphe)',
    category: 'Video',
    description:
      'YouTube patched via Morphe for ad-free playback, SponsorBlock and background play.',
    icon: PlayCircleIcon,
    image: '/media/apps/youtube.webp',
    imageKind: 'icon',
    url: 'https://morphe.software',
  },
  {
    name: 'Morphe Manager',
    category: 'Patcher',
    description: 'Open-source Android app patcher by the Morphe Team.',
    icon: BuildIcon,
    image: '/media/apps/morphe.webp',
    imageKind: 'icon',
    url: 'https://github.com/MorpheApp/morphe-manager',
  },
  {
    name: 'Orion Store',
    category: 'Apps',
    description: 'An open-source store for finding and updating Android apps.',
    icon: StorefrontIcon,
    image: '/media/apps/orion.webp',
    imageKind: 'icon',
    url: 'https://orionstore.pages.dev',
  },
  {
    name: 'Proton Pass',
    category: 'Security',
    description: 'End-to-end encrypted password, alias and passkey manager.',
    icon: LockIcon,
    image: '/media/apps/proton-400.webp',
    imageSrcset:
      '/media/apps/proton-400.webp 400w, /media/apps/proton-720.webp 720w, /media/apps/proton-960.webp 960w',
    imageKind: 'banner',
    url: 'https://proton.me/pass',
  },
  {
    name: 'Spck Code Editor',
    category: 'Development',
    description: 'A code editor with built-in Git for quick edits on Android.',
    icon: CodeIcon,
    image: '/media/apps/spck.webp',
    imageKind: 'icon',
    url: 'https://spck.io',
  },
];
