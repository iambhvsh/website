<script lang="ts">
  import { onMount } from 'svelte';
  import CheckIcon from '~icons/material-symbols/check-rounded';
  import type { SplitMenuItem } from './Split.svelte';

  interface Props {
    items: readonly SplitMenuItem[];
    align: 'start' | 'end';
    menuLabel: string;
    onSelect: (item: SplitMenuItem) => void;
    onClose: () => void;
  }

  let { items, align, menuLabel, onSelect, onClose }: Props = $props();

  let menuEl: HTMLDivElement;
  let trigger: HTMLElement | null | undefined;

  const menuItems = () => [...menuEl.querySelectorAll<HTMLElement>('[role="menuitem"]')];

  onMount(() => {
    trigger = menuEl.parentElement?.querySelector<HTMLElement>('[aria-haspopup="menu"]');
    menuItems()[0]?.focus({ preventScroll: true });
  });

  function handleKeyDown(event: KeyboardEvent) {
    const list = menuItems();
    const index = list.indexOf(document.activeElement as HTMLElement);
    let next: number;

    if (event.key === 'ArrowDown') next = (index + 1) % list.length;
    else if (event.key === 'ArrowUp') next = (index - 1 + list.length) % list.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = list.length - 1;
    else {
      if (event.key === 'Escape' || event.key === 'Tab') {
        if (event.key === 'Escape') event.preventDefault();
        // Focus the trigger first, so Tab continues from there
        trigger?.focus();
        onClose();
      }
      return;
    }

    event.preventDefault();
    list[next]?.focus();
  }

  function select(item: SplitMenuItem) {
    trigger?.focus();
    onSelect(item);
  }
</script>

<div
  class="split-menu"
  class:align-end={align === 'end'}
  role="menu"
  tabindex="-1"
  aria-label={menuLabel}
  bind:this={menuEl}
  onkeydown={handleKeyDown}
>
  {#each items as item (item.label)}
    {#snippet itemBody()}
      {@const ItemIcon = item.icon}
      {#if ItemIcon}
        <span class="menu-ic" aria-hidden="true"><ItemIcon /></span>
      {/if}
      <span class="menu-text">
        <span>{item.label}</span>
        {#if item.subtitle}
          <small class="bs menu-sub">{item.subtitle}</small>
        {/if}
      </span>
      {#if item.selected}
        <span class="menu-ic menu-check" aria-hidden="true"><CheckIcon /></span>
      {/if}
    {/snippet}

    {#if item.href}
      <a
        class="menu-item label"
        class:selected={item.selected}
        href={item.href}
        target={item.external ? '_blank' : undefined}
        rel={item.external ? 'noopener noreferrer' : undefined}
        role="menuitem"
        tabindex="-1"
        onclick={onClose}
      >
        {@render itemBody()}
      </a>
    {:else}
      <button
        type="button"
        class="menu-item label"
        class:selected={item.selected}
        role="menuitem"
        tabindex="-1"
        onclick={() => select(item)}
      >
        {@render itemBody()}
      </button>
    {/if}
  {/each}
</div>

<style>
  .split-menu {
    position: absolute;
    top: calc(100% + 6px);
    left: 0;
    z-index: 30;
    min-width: 210px;
    max-width: calc(100vw - 40px);
    padding: 6px;
    display: flex;
    flex-direction: column;
    gap: 2px;
    background: var(--sf2);
    color: var(--on);
    border-radius: var(--r-lg);
    border: 1px solid color-mix(in srgb, var(--ol-v) 45%, transparent);
    box-shadow:
      0 4px 12px 2px rgba(0, 0, 0, 0.14),
      0 1px 3px rgba(0, 0, 0, 0.2);
    transform-origin: top left;
    animation: menu-enter var(--dur-spring-fast) var(--spring-fast);
  }

  .split-menu.align-end {
    left: auto;
    right: 0;
    transform-origin: top right;
  }

  @keyframes menu-enter {
    from {
      opacity: 0;
      transform: translateY(-6px) scale(0.95);
    }
    to {
      opacity: 1;
      transform: translateY(0) scale(1);
    }
  }

  .menu-item {
    display: flex;
    align-items: center;
    gap: 10px;
    width: 100%;
    padding: 10px 12px;
    border: 0;
    background: transparent;
    color: var(--on);
    text-align: left;
    text-decoration: none;
    font-family: inherit;
    cursor: pointer;
    border-radius: var(--r-md);
    transition:
      background-color var(--dur-short4) var(--ease-emphasized),
      color var(--dur-short4) var(--ease-emphasized);
  }

  .menu-item:hover {
    background: var(--sf3);
  }
  .menu-item.selected {
    background: var(--sc);
    color: var(--onsc);
  }
  .menu-item:focus-visible {
    outline: 2px solid var(--p);
    outline-offset: -2px;
  }
  .menu-ic {
    width: 18px;
    height: 18px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex: none;
    font-size: 18px;
  }
  .menu-text {
    flex: 1;
    display: flex;
    flex-direction: column;
  }
  .menu-check {
    margin-left: auto;
  }
  .menu-sub {
    color: var(--onv);
  }
</style>
