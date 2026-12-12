import type { DeviceItem } from '#lib/types/index.ts';
import EarbudsIcon from '~icons/material-symbols/earbuds-outline-rounded';
import LaptopMacIcon from '~icons/material-symbols/laptop-mac-outline-rounded';
import SmartphoneIcon from '~icons/material-symbols/smartphone-outline';

export const DEVICES: readonly DeviceItem[] = [
  {
    name: 'MacBook Air M5',
    description: 'Where I do most of my coding.',
    icon: LaptopMacIcon,
    href: '/mac',
  },
  {
    name: 'Motorola Edge 50 Fusion',
    description: 'The Android phone I use every day, including for my own apps.',
    icon: SmartphoneIcon,
    href: '/phone',
  },
  {
    name: 'CMF Buds 2 Plus',
    description: 'My earbuds for music and calls.',
    icon: EarbudsIcon,
  },
];
