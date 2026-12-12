<script lang="ts">
  import { Panel, Section, Split, type SplitMenuItem } from '#lib/ui/index.ts';
  import { SITE } from '#lib/config/index.ts';
  import FavoriteIcon from '~icons/material-symbols/favorite-outline-rounded';
  import LocalCafeIcon from '~icons/material-symbols/local-cafe-outline-rounded';

  const sponsorMenuItems: readonly SplitMenuItem[] = [
    {
      label: 'Buy me a coffee',
      subtitle: 'One-time support',
      icon: LocalCafeIcon,
      href: SITE.buyMeACoffeeUrl,
      external: true,
    },
  ];
</script>

<Section id="sponsor" title="Sponsor">
  <Panel tone="tertiary" class="sponsor">
    <p class="bl copy">You can sponsor my open-source projects and writing.</p>

    <Split
      label="GitHub Sponsors"
      tone="on-tertiary"
      align="end"
      href={SITE.githubSponsorsUrl}
      external
      menuLabel="More sponsorship options"
      items={sponsorMenuItems}
    >
      {#snippet leadingIcon()}
        <FavoriteIcon />
      {/snippet}
    </Split>
  </Panel>
</Section>

<style>
  :global(.panel.sponsor) {
    display: flex;
    flex-wrap: wrap;
    gap: 20px;
    align-items: center;
    justify-content: space-between;
  }

  .copy {
    color: inherit;
    opacity: 0.85;
  }
</style>
