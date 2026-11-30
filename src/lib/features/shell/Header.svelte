<script lang="ts">
  import { untrack } from 'svelte';
  import { Button } from '#lib/ui/index.ts';
  import { NAV_ITEMS, SITE } from '#lib/config/index.ts';
  import CloseIcon from '~icons/material-symbols/close-rounded';
  import ContrastIcon from '~icons/material-symbols/contrast';
  import MenuIcon from '~icons/material-symbols/menu-rounded';
  import { themeStore } from '#lib/stores/theme.svelte.ts';
  import Drawer from './Drawer.svelte';

  interface Props {
    activeSection?: string;
  }

  let { activeSection = '' }: Props = $props();
  let navEl = $state<HTMLElement | undefined>(undefined);
  let pillLeft = $state(0);
  let pillWidth = $state(0);
  let pillVisible = $state(false);
  let themeSpin = $state(0);
  let mobileMenuOpen = $state(false);
  let themeTransition: ViewTransition | undefined;

  function syncIndicator() {
    if (!navEl || !activeSection) {
      pillVisible = false;
      return;
    }

    const activeLink = navEl.querySelector<HTMLAnchorElement>(`a[data-section="${activeSection}"]`);
    if (!activeLink) {
      pillVisible = false;
      return;
    }

    pillLeft = activeLink.offsetLeft;
    pillWidth = activeLink.offsetWidth;
    pillVisible = true;
  }

  $effect(() => {
    void activeSection;
    syncIndicator();
  });

  $effect(() => {
    if (!navEl || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(() => untrack(syncIndicator));
    ro.observe(navEl);
    return () => ro.disconnect();
  });

  function handleThemeToggle() {
    themeSpin += 180;
    if (themeTransition) {
      themeTransition.skipTransition();
      void themeTransition.updateCallbackDone.then(themeStore.toggle, themeStore.toggle);
      return;
    }

    const root = document.documentElement;
    if (
      !document.startViewTransition ||
      root.classList.contains('vt-active') ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      themeStore.toggle();
      return;
    }

    root.classList.add('theme-switching');
    themeTransition = document.startViewTransition(themeStore.toggle);
    const finish = () => {
      root.classList.remove('theme-switching');
      themeTransition = undefined;
    };
    void themeTransition.ready.catch(() => {});
    void themeTransition.finished.then(finish, finish);
  }

  function closeMobileMenu() {
    mobileMenuOpen = false;
  }

  function handleKeydown(event: KeyboardEvent) {
    if (event.key === 'Escape' && mobileMenuOpen) {
      mobileMenuOpen = false;
    }
  }
</script>

<svelte:window onkeydown={handleKeydown} />

{#if mobileMenuOpen}
  <button
    type="button"
    class="menu-scrim"
    aria-label="Close navigation menu"
    onclick={closeMobileMenu}
  ></button>
{/if}

<header>
  <div class="bar">
    <a href="/" class="name hero" onclick={closeMobileMenu}>{SITE.brand}</a>
    <nav bind:this={navEl} class="label" aria-label="Primary">
      <span
        class="nav-pill"
        class:visible={pillVisible}
        style:transform="translateX({pillLeft}px)"
        style:width="{pillWidth}px"
        aria-hidden="true"
      ></span>
      {#each NAV_ITEMS as item (item.href)}
        <a
          href={item.href}
          data-section={item.sectionId}
          class:on={activeSection === item.sectionId}
          aria-current={activeSection === item.sectionId ? 'page' : undefined}
        >
          {item.label}
        </a>
      {/each}
    </nav>
    <div class="actions">
      <Button variant="tonal" iconOnly ariaLabel="Toggle theme" onclick={handleThemeToggle}>
        {#snippet icon()}
          <span class="theme-glyph" style:transform="rotate({themeSpin}deg)">
            <ContrastIcon />
          </span>
        {/snippet}
      </Button>
      <Button
        variant={mobileMenuOpen ? 'filled' : 'tonal'}
        iconOnly
        class={mobileMenuOpen ? 'menu-btn open' : 'menu-btn'}
        ariaLabel={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        ariaPressed={mobileMenuOpen}
        onclick={() => (mobileMenuOpen = !mobileMenuOpen)}
      >
        {#snippet icon()}
          <span class="menu-glyph" class:open={mobileMenuOpen}>
            {#if mobileMenuOpen}
              <CloseIcon />
            {:else}
              <MenuIcon />
            {/if}
          </span>
        {/snippet}
      </Button>
    </div>
  </div>

  <Drawer open={mobileMenuOpen} {activeSection} onClose={closeMobileMenu} />
</header>

<style>
  .menu-scrim {
    display: none;
  }

  header {
    position: fixed;
    top: calc(env(safe-area-inset-top, 0px) + 12px);
    left: 0;
    right: 0;
    z-index: 20;
    pointer-events: none;
  }

  .bar {
    pointer-events: auto;
    max-width: 1100px;
    margin: 0 20px;
    display: flex;
    align-items: center;
    gap: 8px;
    background: color-mix(in srgb, var(--sf2) 68%, transparent);
    -webkit-backdrop-filter: blur(24px) saturate(1.6);
    backdrop-filter: blur(24px) saturate(1.6);
    padding: 8px 8px 8px 20px;
    border-radius: var(--r-xl-inc);
  }

  @media (min-width: 1140px) {
    .bar {
      margin: 0 auto;
    }
  }

  .name {
    flex: 1;
    font-size: 18px;
    color: inherit;
    text-decoration: none;
  }
  .bar nav {
    position: relative;
    display: flex;
    gap: 2px;
  }
  .nav-pill {
    position: absolute;
    top: 0;
    bottom: 0;
    left: 0;
    z-index: 0;
    background: var(--sc);
    border-radius: var(--r-lg-inc);
    opacity: 0;
    pointer-events: none;
    transition:
      transform var(--dur-spring) var(--spring),
      width var(--dur-spring) var(--spring),
      opacity var(--dur-short4) var(--ease-emphasized),
      border-radius var(--dur-spring-fast) var(--spring-fast);
  }
  .nav-pill.visible {
    opacity: 1;
  }
  .bar nav a {
    position: relative;
    z-index: 1;
    padding: 10px 16px;
    border-radius: var(--r-lg-inc);
    color: var(--onv);
    text-decoration: none;
    transition:
      border-radius var(--dur-spring-fast) var(--spring-fast),
      background-color var(--dur-short4) var(--ease-emphasized),
      color var(--dur-short4) var(--ease-emphasized);
  }
  .bar nav a:hover {
    background: color-mix(in srgb, var(--sc) 45%, transparent);
    color: var(--onsc);
    border-radius: var(--r-md);
  }
  .bar nav a:active {
    border-radius: var(--r-sm);
  }
  .bar nav a.on {
    color: var(--onsc);
  }
  .theme-glyph {
    display: inline-flex;
    transition: transform var(--dur-spring) var(--spring);
  }
  .menu-glyph {
    display: inline-flex;
    transition: transform var(--dur-spring-fast) var(--spring-fast);
  }
  .menu-glyph.open {
    transform: rotate(90deg);
  }

  .actions {
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .actions :global(.menu-btn) {
    display: none;
  }

  @media (max-width: 700px) {
    .menu-scrim {
      display: block;
      position: fixed;
      inset: 0;
      z-index: 19;
      border: 0;
      padding: 0;
      background: color-mix(in srgb, var(--bg) 52%, transparent);
      backdrop-filter: blur(6px);
      cursor: pointer;
    }
    .bar nav {
      display: none;
    }
    .actions :global(.menu-btn) {
      display: inline-flex;
    }
  }
</style>
