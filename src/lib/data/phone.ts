import AccountBalanceWalletIcon from '~icons/material-symbols/account-balance-wallet-outline-rounded';
import AndroidIcon from '~icons/material-symbols/android';
import BookmarksIcon from '~icons/material-symbols/bookmarks-outline-rounded';
import BuildIcon from '~icons/material-symbols/build-outline-rounded';
import CodeIcon from '~icons/material-symbols/code-rounded';
import HardDriveIcon from '~icons/material-symbols/hard-drive-outline-rounded';
import LockIcon from '~icons/material-symbols/lock-outline';
import MemoryIcon from '~icons/material-symbols/memory-rounded';
import MusicNoteIcon from '~icons/material-symbols/music-note-rounded';
import PlayCircleIcon from '~icons/material-symbols/play-circle-outline-rounded';
import SendIcon from '~icons/material-symbols/send-outline-rounded';
import SmartphoneIcon from '~icons/material-symbols/smartphone-outline';
import StorefrontIcon from '~icons/material-symbols/storefront-outline-rounded';
import type { SetupApp, SpecItem } from '#lib/types/index.ts';

export const PHONE_SPECS: readonly SpecItem[] = [
  { label: 'Device', value: 'Motorola Edge 50 Fusion', icon: SmartphoneIcon },
  { label: 'Chip', value: 'Snapdragon 7s Gen 2', icon: MemoryIcon },
  { label: 'Memory', value: '12GB RAM', icon: MemoryIcon },
  { label: 'Storage', value: '256GB', icon: HardDriveIcon },
  { label: 'OS', value: 'Android 16, PixelOS', icon: AndroidIcon },
];

export const PHONE_APPS: readonly SetupApp[] = [
  {
    name: 'Shelf',
    category: 'Bookmarks',
    description:
      'Privacy-first, offline-first Android bookmark manager I built with link previews, collections, tags, reminders and biometric lock.',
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
      'Privacy-first, fully offline expense tracker in Material 3 Expressive with a spending dashboard and zero analytics.',
    icon: AccountBalanceWalletIcon,
    image: '/media/apps/outflow.webp',
    imageKind: 'icon',
    stageColor: '#04a6ba',
    url: 'https://github.com/iambhvsh/outflow',
  },
  {
    name: 'Koda',
    category: 'Music',
    description: 'Clean, focused music client for everyday listening.',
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
    description: 'Instant cross-device file transfers between Android and Mac.',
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
    stageColor: '#fe0838',
    url: 'https://morphe.software',
  },
  {
    name: 'Morphe Manager',
    category: 'Patcher',
    description: 'Open-source Android app patcher by the Morphe Team.',
    icon: BuildIcon,
    image: '/media/apps/morphe.webp',
    imageKind: 'icon',
    stageColor: '#1e5ba9',
    url: 'https://github.com/MorpheApp/morphe-manager',
  },
  {
    name: 'Orion Store',
    category: 'Apps',
    description: 'Clean, open-source Android app store for discovering and updating apps.',
    icon: StorefrontIcon,
    image: '/media/apps/orion.webp',
    imageKind: 'icon',
    stageColor: '#666ae2',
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
    description: 'Lightweight code editor and Git client for quick edits right on Android.',
    icon: CodeIcon,
    image: '/media/apps/spck.webp',
    imageKind: 'icon',
    stageColor: '#161c25',
    url: 'https://spck.io',
  },
];
