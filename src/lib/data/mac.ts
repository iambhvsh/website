import type { SetupApp, SpecItem } from '#lib/types/index.ts';
import ArchiveIcon from '~icons/material-symbols/folder-zip-outline-rounded';
import CleaningIcon from '~icons/material-symbols/cleaning-services-outline-rounded';
import CodeIcon from '~icons/material-symbols/code-rounded';
import HardDriveIcon from '~icons/material-symbols/hard-drive-outline-rounded';
import LaptopMacIcon from '~icons/material-symbols/laptop-mac-outline-rounded';
import MemoryIcon from '~icons/material-symbols/memory-rounded';
import MouseIcon from '~icons/material-symbols/mouse-outline-rounded';
import MusicNoteIcon from '~icons/material-symbols/music-note-rounded';
import PlayCircleIcon from '~icons/material-symbols/play-circle-outline-rounded';
import SendIcon from '~icons/material-symbols/send-outline-rounded';
import SettingsIcon from '~icons/material-symbols/settings-outline-rounded';
import WebIcon from '~icons/material-symbols/web-asset-rounded';

export const MAC_SPECS: readonly SpecItem[] = [
  { label: 'Model', value: 'MacBook Air M5', icon: LaptopMacIcon },
  { label: 'Memory', value: '16GB Unified', icon: MemoryIcon },
  { label: 'Storage', value: '512GB SSD', icon: HardDriveIcon },
  { label: 'OS', value: 'macOS Golden Gate 27.2.1', icon: SettingsIcon },
];

export const MAC_APPS: readonly SetupApp[] = [
  {
    name: 'Xcode',
    category: 'Development',
    description: 'Building and learning Swift & SwiftUI apps.',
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
    description: 'Primary IDE for web, TypeScript, Svelte and agentic workflows.',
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
    description: 'Default daily browser: fast, quiet and easy on battery.',
    icon: WebIcon,
    image: '/media/apps/safari.webp',
    imageKind: 'icon',
    stageColor: '#0388fe',
    url: 'https://www.apple.com/safari/',
  },
  {
    name: 'Helium',
    category: 'Browser',
    description: 'Minimal, privacy-focused browser for clean, distraction-free browsing.',
    icon: WebIcon,
    image: '/media/apps/helium.webp',
    imageKind: 'banner',
    url: 'https://helium.computer',
  },
  {
    name: 'Purge',
    category: 'Utilities',
    description: 'Open-source cache and Xcode derived-data cleaner.',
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
    description: 'Native SwiftUI Liquid Glass client for YouTube Music.',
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
    description: 'Modern, native macOS media player built on mpv.',
    icon: PlayCircleIcon,
    image: '/media/apps/icon.webp',
    imageKind: 'icon',
    stageColor: '#25272b',
    url: 'https://iina.io',
  },
  {
    name: 'Blip',
    category: 'Transfer',
    description: 'Instant cross-device file transfers between Mac and Android.',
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
    description: 'Handles every archive format cleanly without getting in the way.',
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
    stageColor: '#161927',
    url: 'https://mos.caldis.me',
  },
];
