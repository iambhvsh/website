<script lang="ts">
  import type { Component } from 'svelte';
  import { Icon } from '#lib/ui/index.ts';
  import { FOOTER_LINKS, SITE } from '#lib/config/index.ts';
  import ArrowUpwardIcon from '~icons/material-symbols/arrow-upward-rounded';
  import ArticleIcon from '~icons/material-symbols/article-outline-rounded';
  import DescriptionIcon from '~icons/material-symbols/description-outline-rounded';
  import MailIcon from '~icons/material-symbols/mail-outline-rounded';

  const LINK_ICONS: Record<string, Component> = {
    Email: MailIcon,
    Résumé: DescriptionIcon,
    Writing: ArticleIcon,
  };

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
</script>

<footer>
  <div class="wrap">
    <div class="ft-card">
      <p class="fl-head bs">Links</p>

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

      <div class="ft-meta bs">
        <span class="ft-copy">{SITE.copyright} · This site uses Vercel Web Analytics.</span>
        <button type="button" class="ft-top bs" onclick={scrollToTop}>
          <span>Back to top</span>
          <ArrowUpwardIcon aria-hidden="true" />
        </button>
      </div>
    </div>
  </div>
</footer>

<style>
  footer {
    padding: 48px 0 40px;
  }

  .ft-card {
    background: var(--sf);
    border-radius: var(--r-xl);
    padding: 28px 32px;
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  .fl-head {
    text-transform: uppercase;
    letter-spacing: 0.12em;
    color: var(--onv);
  }

  .fl-group {
    display: flex;
    align-items: stretch;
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
    background: var(--sf3);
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
    background: var(--sc);
    color: var(--onsc);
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
    color: var(--on);
  }

  .fl-btn:active .fl-ic {
    color: var(--onsc);
  }

  .fl-ic :global(.glyph) {
    width: 18px;
    height: 18px;
  }

  .ft-meta {
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 12px;
    padding-top: 4px;
    color: var(--onv);
  }

  .ft-top {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 6px 12px;
    border: 0;
    border-radius: var(--r-full);
    background: transparent;
    color: var(--onv);
    font-family: inherit;
    cursor: pointer;
    transition:
      background-color var(--dur-short4) var(--ease-emphasized),
      color var(--dur-short4) var(--ease-emphasized);
  }

  .ft-top:hover {
    background: var(--sf2);
    color: var(--on);
  }

  .ft-top:focus-visible {
    outline: 3px solid var(--p);
    outline-offset: 2px;
  }

  @media (max-width: 640px) {
    footer {
      padding: 36px 0 32px;
    }

    .ft-card {
      padding: 20px;
      border-radius: var(--r-lg);
    }

    .fl-group {
      flex-direction: column;
    }

    .fl-btn {
      flex: none;
      justify-content: flex-start;
      padding: 0 20px;
    }

    .fl-btn:first-child {
      border-radius: var(--r-pill-btn) var(--r-pill-btn) var(--r-sm) var(--r-sm);
    }

    .fl-btn:last-child {
      border-radius: var(--r-sm) var(--r-sm) var(--r-pill-btn) var(--r-pill-btn);
    }

    .fl-btn:first-child:hover {
      border-radius: var(--r-pill-btn) var(--r-pill-btn) var(--r-lg) var(--r-lg);
    }

    .fl-btn:last-child:hover {
      border-radius: var(--r-lg) var(--r-lg) var(--r-pill-btn) var(--r-pill-btn);
    }
  }
</style>
