<script lang="ts">
  import { Panel, Section, Subhero } from '#lib/ui/index.ts';
  import { SITE } from '#lib/config/index.ts';
  import DarkModeIcon from '~icons/material-symbols/dark-mode-outline-rounded';
  import GridViewIcon from '~icons/material-symbols/grid-view-outline-rounded';
  import LocationOnIcon from '~icons/material-symbols/location-on-outline-rounded';
  import PersonIcon from '~icons/material-symbols/person-outline-rounded';
  import SchoolIcon from '~icons/material-symbols/school-outline-rounded';

  const HIGHLIGHTS = [
    { label: 'Archive', value: '7 projects', icon: GridViewIcon },
    { label: 'Hours', value: 'Late nights', icon: DarkModeIcon },
    { label: 'Based in', value: SITE.location, icon: LocationOnIcon },
    { label: 'Degree', value: 'BSc IT', icon: SchoolIcon },
  ] as const;
</script>

<Section id="about">
  <Subhero
    class="about-hero"
    eyebrow="About"
    title="Bhavesh"
    subtitle="My background, the tools and devices I use, and what I’m interested in."
    chips={HIGHLIGHTS}
    icon={PersonIcon}
    initialShape={0}
    scrollHref="#bio"
    scrollLabel="Read more"
  />

  <div id="bio" class="bio-section">
    <Panel class="bio">
      <p class="bl inline">
        Pursuing a <b>Bachelor of Science in Information Technology</b> while independently building web
        interfaces, developer tools and small systems.
      </p>
      <p class="bl inline">
        The interest in technology started early and mostly self-directed. Over time it became more
        focused: building things with care, and paying attention to the difference between software
        that <b>works</b> and software that <b>feels right</b>.
      </p>
      <p class="bl inline">
        Most projects are frontend. Transition timing, state, layout density, behaviour under edge
        conditions. Small decisions that compound. The preference throughout: do less, but do it
        carefully.
      </p>
    </Panel>
  </div>
</Section>

<style>
  :global(#about.page-section) {
    padding-top: 0 !important;
  }

  :global(.about-hero .visual-shape) {
    --shape-fill: var(--pc);
    color: var(--onpc);
  }

  .bio-section {
    padding: 32px 0 16px;
  }

  :global(.bio) p {
    color: var(--onv);
  }

  :global(.bio) b {
    color: var(--on);
    font-weight: 600;
  }

  :global(.bio) p + p {
    margin-top: 16px;
  }

  @media (max-width: 640px) {
    :global(.bio) {
      padding: 24px;
    }
  }
</style>
