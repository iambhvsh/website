import type { DetailItem, SetupApp } from '#lib/types/index.ts';
import ArchiveIcon from '~icons/material-symbols/folder-zip-outline-rounded';
import CleaningIcon from '~icons/material-symbols/cleaning-services-outline-rounded';
import CodeIcon from '~icons/material-symbols/code-rounded';
import MouseIcon from '~icons/material-symbols/mouse-outline-rounded';
import MusicNoteIcon from '~icons/material-symbols/music-note-rounded';
import PlayCircleIcon from '~icons/material-symbols/play-circle-outline-rounded';
import SendIcon from '~icons/material-symbols/send-outline-rounded';
import WebIcon from '~icons/material-symbols/web-asset-rounded';

export const MAC_SPECS: readonly DetailItem[] = [
  { label: 'Model', value: 'MacBook Air M5' },
  { label: 'Memory', value: '16 GB unified memory' },
  { label: 'Storage', value: '512 GB SSD' },
  { label: 'Operating system', value: 'macOS Golden Gate 27.2.1' },
];

export const MAC_APPS: readonly SetupApp[] = [
  {
    name: 'Xcode',
    category: 'Development',
    description: 'I use Xcode to learn Swift and build apps with SwiftUI.',
    icon: CodeIcon,
    image: '/media/apps/xcode-400.webp',
    imageSrcset:
      '/media/apps/xcode-400.webp 400w, /media/apps/xcode-720.webp 720w, /media/apps/xcode-960.webp 960w',
    imageKind: 'banner',
    url: 'https://developer.apple.com/xcode/',
  },
  {
    name: 'Antigravity IDE',
    category: 'Editor',
    description: 'My primary editor for Svelte and TypeScript, with built-in coding agents.',
    icon: CodeIcon,
    image: '/media/apps/antigravity-400.webp',
    imageSrcset:
      '/media/apps/antigravity-400.webp 400w, /media/apps/antigravity-720.webp 720w, /media/apps/antigravity-960.webp 960w',
    imageKind: 'banner',
    url: 'https://antigravity.google',
  },
  {
    name: 'Safari',
    category: 'Browser',
    description: 'My default browser for its speed and battery efficiency.',
    icon: WebIcon,
    image: '/media/apps/safari.webp',
    imageKind: 'icon',
    url: 'https://www.apple.com/safari/',
  },
  {
    name: 'Helium',
    category: 'Browser',
    description: 'A browser with a simple interface and an emphasis on privacy.',
    icon: WebIcon,
    image: '/media/apps/helium.webp',
    imageKind: 'banner',
    url: 'https://helium.computer',
  },
  {
    name: 'Purge',
    category: 'Utilities',
    description:
      'A free, open-source tool for clearing caches and leftover app files. It also finds large files.',
    icon: CleaningIcon,
    image: '/media/apps/purge-400.webp',
    imageSrcset:
      '/media/apps/purge-400.webp 400w, /media/apps/purge-720.webp 720w, /media/apps/purge-960.webp 960w',
    imageKind: 'banner',
    url: 'https://purgemac.com',
  },
  {
    name: 'Koda',
    category: 'Music',
    description: 'A YouTube Music app built with SwiftUI that uses Liquid Glass.',
    icon: MusicNoteIcon,
    image: '/media/apps/koda-400.webp',
    imageSrcset:
      '/media/apps/koda-400.webp 400w, /media/apps/koda-720.webp 720w, /media/apps/koda-960.webp 960w',
    imageKind: 'banner',
    url: 'https://github.com/Ivorisnoob/iKoda',
  },
  {
    name: 'IINA',
    category: 'Media',
    description: 'A Mac media player built on mpv.',
    icon: PlayCircleIcon,
    image: '/media/apps/icon.webp',
    imageKind: 'icon',
    url: 'https://iina.io',
  },
  {
    name: 'Blip',
    category: 'Transfer',
    description: 'File transfers between my Mac and Android phone.',
    icon: SendIcon,
    image: '/media/apps/blip-400.webp',
    imageSrcset:
      '/media/apps/blip-400.webp 400w, /media/apps/blip-720.webp 720w, /media/apps/blip-960.webp 960w',
    imageKind: 'banner',
    url: 'https://blip.net',
  },
  {
    name: 'The Unarchiver',
    category: 'Utilities',
    description: 'My utility for opening compressed files on the Mac.',
    icon: ArchiveIcon,
    image: '/media/apps/unarchiver-400.webp',
    imageSrcset:
      '/media/apps/unarchiver-400.webp 400w, /media/apps/unarchiver-720.webp 720w, /media/apps/unarchiver-960.webp 960w',
    imageKind: 'banner',
    url: 'https://theunarchiver.com',
  },
  {
    name: 'Mos',
    category: 'Mouse',
    description: 'Smooth scrolling and separate scroll direction for external mice.',
    icon: MouseIcon,
    image: '/media/apps/mos.webp',
    imageKind: 'icon',
    url: 'https://mos.caldis.me',
  },
];
