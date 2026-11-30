<script lang="ts">
  import type { Component } from 'svelte';
  import { Icon } from '#lib/ui/index.ts';
  import { FOOTER_LINKS, SITE } from '#lib/config/index.ts';
  import DescriptionIcon from '~icons/material-symbols/description-outline-rounded';
  import MailIcon from '~icons/material-symbols/mail-outline-rounded';

  const LINK_ICONS: Record<string, Component> = {
    Email: MailIcon,
    Résumé: DescriptionIcon,
  };
</script>

<footer>
  <nav class="footer-links" aria-label="Footer links">
    {#each FOOTER_LINKS as link (link.href)}
      {@const LinkIcon = LINK_ICONS[link.label]}
      <a
        class="footer-link label flex500"
        href={link.href}
        target={link.external ? '_blank' : undefined}
        rel={link.external ? 'noopener noreferrer' : undefined}
      >
        {#if link.label === 'GitHub'}
          <Icon name="github" />
        {:else if link.label === 'LinkedIn'}
          <Icon name="linkedin" />
        {:else if LinkIcon}
          <LinkIcon aria-hidden="true" />
        {/if}
        <span>{link.label}</span>
      </a>
    {/each}
  </nav>

  <p class="bs">{SITE.copyright}</p>
</footer>

<style>
  footer {
    display: grid;
    justify-items: center;
    gap: 12px;
    padding: 48px 20px 40px;
    text-align: center;
    color: var(--onv);
  }

  .footer-links {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    width: min(100%, 32rem);
    gap: 3px;
  }

  .footer-link {
    --inner-radius: var(--r-sm);
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    min-height: 48px;
    border-radius: var(--inner-radius);
    background: var(--sf2);
    color: var(--on);
    text-decoration: none;
    transition:
      border-radius var(--dur-spring-fast) var(--spring-fast),
      background-color var(--dur-short4) var(--ease-emphasized),
      color var(--dur-short4) var(--ease-emphasized);
  }

  .footer-link:where(:first-child) {
    border-start-start-radius: var(--r-pill-btn);
    border-end-start-radius: var(--r-pill-btn);
  }

  .footer-link:where(:last-child) {
    border-start-end-radius: var(--r-pill-btn);
    border-end-end-radius: var(--r-pill-btn);
  }

  .footer-link :global(svg) {
    width: 20px;
    height: 20px;
  }

  .footer-link:is(:hover, :focus-visible) {
    --inner-radius: var(--r-lg);
    background: var(--sf3);
  }

  .footer-link:active {
    border-radius: var(--r-md);
    background: var(--sc);
    color: var(--onsc);
  }

  .footer-link:focus-visible {
    outline: 3px solid var(--p);
    outline-offset: 2px;
    z-index: 1;
  }

  @media (max-width: 640px) {
    footer {
      padding-block: 36px 32px;
    }
  }

  @media (max-width: 440px) {
    .footer-links {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .footer-link:where(:nth-child(odd)) {
      border-start-start-radius: var(--r-pill-btn);
      border-end-start-radius: var(--r-pill-btn);
    }

    .footer-link:where(:nth-child(even)) {
      border-start-end-radius: var(--r-pill-btn);
      border-end-end-radius: var(--r-pill-btn);
    }
  }
</style>
