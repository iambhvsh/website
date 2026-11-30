<script lang="ts">
  import { Badge } from '#lib/ui/index.ts';
  import { NAV_ITEMS, SITE } from '#lib/config/index.ts';
  import { BADGE_REST_SHAPES } from '#lib/utils/index.ts';
  import ArrowOutwardIcon from '~icons/material-symbols/arrow-outward-rounded';
  import EditNoteIcon from '~icons/material-symbols/edit-note-rounded';
  import GridViewIcon from '~icons/material-symbols/grid-view-rounded';
  import HomeIcon from '~icons/material-symbols/home-rounded';
  import LaptopMacIcon from '~icons/material-symbols/laptop-mac-outline';
  import MusicNoteIcon from '~icons/material-symbols/music-note-rounded';
  import PersonIcon from '~icons/material-symbols/person-rounded';
  import SmartphoneIcon from '~icons/material-symbols/smartphone-outline';

  interface Props {
    open: boolean;
    activeSection: string;
    onClose: () => void;
  }

  let { open, activeSection, onClose }: Props = $props();

  const MOBILE_ICONS: Record<string, typeof HomeIcon> = {
    '': HomeIcon,
    about: PersonIcon,
    work: GridViewIcon,
    writing: EditNoteIcon,
    music: MusicNoteIcon,
    mac: LaptopMacIcon,
    phone: SmartphoneIcon,
  };

  const MOBILE_ITEMS = [{ label: 'Home', href: '/', sectionId: '' }, ...NAV_ITEMS];

  function handleItemClick(event: MouseEvent) {
    if (event.currentTarget instanceof HTMLElement) {
      event.currentTarget.blur();
    }
    onClose();
  }
</script>

<div class="mobile-drawer" class:open inert={!open}>
  <div class="mobile-drawer-inner">
    <nav class="mobile-nav" aria-label="Mobile navigation">
      <div class="mobile-nav-head">
        <span class="label mobile-eyebrow">Navigate</span>
        <span class="bs mobile-handle">@{SITE.handle}</span>
      </div>
      <div class="mobile-list">
        {#each MOBILE_ITEMS as item, i (item.href)}
          {@const ItemIcon = MOBILE_ICONS[item.sectionId] ?? HomeIcon}
          {@const isActive = activeSection === item.sectionId}
          <a
            href={item.href}
            class="mobile-item"
            class:on={isActive}
            style:--item-delay="{i * 28}ms"
            aria-current={isActive ? 'page' : undefined}
            onclick={handleItemClick}
          >
            <Badge
              shape={BADGE_REST_SHAPES[i % BADGE_REST_SHAPES.length]}
              tone={isActive ? 'primary' : 'secondary'}
              spring="fast"
            >
              <ItemIcon />
            </Badge>
            <span class="tm flex600 mobile-label">{item.label}</span>
            {#if isActive}
              <span class="active-dot" aria-hidden="true"></span>
            {:else}
              <ArrowOutwardIcon class="mobile-arrow" aria-hidden="true" />
            {/if}
          </a>
        {/each}
      </div>
    </nav>
  </div>
</div>

<style>
  .mobile-drawer {
    display: none;
  }

  @media (max-width: 700px) {
    .mobile-drawer {
      pointer-events: none;
      display: grid;
      grid-template-rows: 0fr;
      opacity: 0;
      transform: translateY(-10px);
      transform-origin: top center;
      margin: 8px 20px 0;
      transition:
        grid-template-rows 220ms var(--ease-emphasized-accel),
        opacity 180ms var(--ease-emphasized-accel),
        transform 220ms var(--ease-emphasized-accel);
    }

    .mobile-drawer.open {
      grid-template-rows: 1fr;
      opacity: 1;
      transform: translateY(0);
      pointer-events: auto;
      transition:
        grid-template-rows 420ms var(--ease-emphasized-decel),
        opacity 260ms var(--ease-emphasized-decel),
        transform 420ms var(--spring-fast);
    }

    .mobile-drawer-inner {
      overflow: hidden;
      border-radius: var(--r-xl-inc);
    }

    .mobile-nav {
      display: flex;
      flex-direction: column;
      gap: 10px;
      padding: 14px;
      background: color-mix(in srgb, var(--sf2) 74%, transparent);
      -webkit-backdrop-filter: blur(24px) saturate(1.6);
      backdrop-filter: blur(24px) saturate(1.6);
      border-radius: var(--r-xl-inc);
    }

    .mobile-nav-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 2px 8px;
    }

    .mobile-eyebrow {
      color: var(--p);
    }

    .mobile-handle {
      color: var(--onv);
    }

    .mobile-list {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .mobile-item {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 8px 14px 8px 8px;
      border-radius: var(--r-lg);
      background: var(--sf);
      color: var(--on);
      text-decoration: none;
      opacity: 0;
      transform: translateY(-6px);
      transition:
        opacity 180ms var(--ease-emphasized-accel),
        transform 180ms var(--ease-emphasized-accel),
        border-radius var(--dur-spring-fast) var(--spring-fast),
        background-color var(--dur-short4) var(--ease-emphasized),
        color var(--dur-short4) var(--ease-emphasized);
    }

    .mobile-drawer.open .mobile-item {
      opacity: 1;
      transform: translateY(0);
      transition:
        opacity 280ms var(--ease-emphasized-decel) var(--item-delay, 0ms),
        transform 340ms var(--ease-emphasized-decel) var(--item-delay, 0ms),
        border-radius var(--dur-spring-fast) var(--spring-fast),
        background-color var(--dur-short4) var(--ease-emphasized),
        color var(--dur-short4) var(--ease-emphasized);
    }

    .mobile-item :global(.badge.morph-shape) {
      width: 38px;
      height: 38px;
      flex: none;
    }

    .mobile-item :global(.badge.morph-shape .ms-icon) {
      font-size: 19px;
    }

    .mobile-label {
      flex: 1;
    }

    .active-dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: currentColor;
      flex: none;
    }

    .mobile-item :global(.mobile-arrow) {
      font-size: 18px;
      color: var(--onv);
      flex: none;
      transition: color var(--dur-short4) var(--ease-emphasized);
    }

    .mobile-item:hover {
      background: var(--sc);
      color: var(--onsc);
      border-radius: var(--r-xl);
    }

    .mobile-item:hover :global(.mobile-arrow) {
      color: var(--onsc);
    }

    .mobile-item:active {
      border-radius: var(--r-md);
    }

    .mobile-item.on {
      background: var(--pc);
      color: var(--onpc);
      border-radius: var(--r-xl);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .mobile-drawer,
    .mobile-drawer.open,
    .mobile-item,
    .mobile-drawer.open .mobile-item {
      transition: none;
    }
  }
</style>
