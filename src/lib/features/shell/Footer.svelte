<script lang="ts">
  import type { Component } from 'svelte';
  import { Icon } from '#lib/ui/index.ts';
  import { FOOTER_LINKS, SITE } from '#lib/config/index.ts';
  import ArticleIcon from '~icons/material-symbols/article-outline-rounded';
  import DescriptionIcon from '~icons/material-symbols/description-outline-rounded';
  import MailIcon from '~icons/material-symbols/mail-outline-rounded';

  const LINK_ICONS: Record<string, Component> = {
    Email: MailIcon,
    Résumé: DescriptionIcon,
    Writing: ArticleIcon,
  };
</script>

<footer>
  <div class="wrap ft-content">
    <nav class="fl-group" aria-label="Footer links">
      {#each FOOTER_LINKS as link (link.href)}
        {@const LinkIcon = LINK_ICONS[link.label]}
        <a
          class="fl-btn flex500"
          href={link.href}
          target={link.external ? '_blank' : undefined}
          rel={link.external ? 'noopener noreferrer' : undefined}
        >
          <span class="fl-ic" aria-hidden="true">
            {#if link.label === 'GitHub'}
              <Icon name="github" />
            {:else if link.label === 'LinkedIn'}
              <Icon name="linkedin" />
            {:else if LinkIcon}
              <LinkIcon />
            {/if}
          </span>
          <span>{link.label}</span>
        </a>
      {/each}
    </nav>
    <p class="ft-copy bs">{SITE.copyright}</p>
  </div>
</footer>

<style>
  footer {
    padding: 48px 0 40px;
  }

  .ft-content {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 16px;
  }

  .fl-group {
    display: flex;
    width: 100%;
    max-width: 36rem;
    gap: 2px;
  }

  .fl-btn {
    flex: 1;
    min-width: 0;
    height: 48px;
    padding: 0 16px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    font-size: 14px;
    line-height: 20px;
    letter-spacing: 0.1px;
    background: var(--sf2);
    color: var(--on);
    text-decoration: none;
    border-radius: var(--r-sm);
    white-space: nowrap;
    transition:
      border-radius var(--dur-spring-fast) var(--spring-fast),
      background-color var(--dur-short4) var(--ease-emphasized),
      color var(--dur-short4) var(--ease-emphasized);
  }

  .fl-btn:first-child {
    border-radius: var(--r-pill-btn) var(--r-sm) var(--r-sm) var(--r-pill-btn);
  }

  .fl-btn:last-child {
    border-radius: var(--r-sm) var(--r-pill-btn) var(--r-pill-btn) var(--r-sm);
  }

  .fl-btn:only-child {
    border-radius: var(--r-pill-btn);
  }

  .fl-btn:hover {
    background: var(--sc);
    color: var(--onsc);
    border-radius: var(--r-lg);
  }

  .fl-btn:first-child:hover {
    border-radius: var(--r-pill-btn) var(--r-lg) var(--r-lg) var(--r-pill-btn);
  }

  .fl-btn:last-child:hover {
    border-radius: var(--r-lg) var(--r-pill-btn) var(--r-pill-btn) var(--r-lg);
  }

  .fl-btn:active,
  .fl-btn:first-child:active,
  .fl-btn:last-child:active {
    background: var(--pc);
    color: var(--onpc);
    border-radius: var(--r-md);
  }

  .fl-btn:focus-visible {
    outline: 3px solid var(--p);
    outline-offset: 2px;
    z-index: 1;
  }

  .fl-ic {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: 18px;
    color: var(--onv);
    transition: color var(--dur-short4) var(--ease-emphasized);
  }

  .fl-btn:hover .fl-ic {
    color: var(--onsc);
  }

  .fl-btn:active .fl-ic {
    color: var(--onpc);
  }

  .fl-ic :global(.glyph) {
    width: 18px;
    height: 18px;
  }

  .ft-copy {
    color: var(--onv);
    text-align: center;
  }

  @media (max-width: 520px) {
    footer {
      padding: 36px 0 32px;
    }

    .fl-group {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      max-width: 20rem;
    }

    .fl-btn:nth-child(odd) {
      border-radius: var(--r-pill-btn) var(--r-sm) var(--r-sm) var(--r-pill-btn);
    }

    .fl-btn:nth-child(even) {
      border-radius: var(--r-sm) var(--r-pill-btn) var(--r-pill-btn) var(--r-sm);
    }
  }
</style>
