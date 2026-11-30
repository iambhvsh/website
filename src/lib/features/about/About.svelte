<script lang="ts">
  import { Badge, Section, Subhero } from '#lib/ui/index.ts';
  import { SITE } from '#lib/config/index.ts';
  import { BADGE_REST_SHAPES, getTone } from '#lib/utils/index.ts';
  import DarkModeIcon from '~icons/material-symbols/dark-mode-outline-rounded';
  import GridViewIcon from '~icons/material-symbols/grid-view-outline-rounded';
  import LocationOnIcon from '~icons/material-symbols/location-on-outline-rounded';
  import PersonIcon from '~icons/material-symbols/person-outline-rounded';
  import SchoolIcon from '~icons/material-symbols/school-outline-rounded';
  import LanguageIcon from '~icons/material-symbols/language';
  import LightbulbIcon from '~icons/material-symbols/lightbulb-outline-rounded';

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
</Section>

<Section id="bio" title="Background and approach">
  <div class="bio-grid">
    <div>
      <div class="bio-head">
        <Badge shape={BADGE_REST_SHAPES[0]} tone={getTone(0)}><SchoolIcon /></Badge>
        <h3 class="tl flex600">Education</h3>
      </div>
      <p class="bl inline">
        Pursuing a <b>Bachelor of Science in Information Technology</b> while independently building web
        interfaces, developer tools and small systems.
      </p>
    </div>
    <div>
      <div class="bio-head">
        <Badge shape={BADGE_REST_SHAPES[1]} tone={getTone(1)}><LightbulbIcon /></Badge>
        <h3 class="tl flex600">How I started</h3>
      </div>
      <p class="bl inline">
        The interest in technology started early and mostly self-directed. Over time it became more
        focused: building things with care, and paying attention to the difference between software
        that <b>works</b> and software that <b>feels right</b>.
      </p>
    </div>
    <div>
      <div class="bio-head">
        <Badge shape={BADGE_REST_SHAPES[2]} tone={getTone(2)}><LanguageIcon /></Badge>
        <h3 class="tl flex600">Frontend focus</h3>
      </div>
      <p class="bl inline">
        Most projects are frontend. Transition timing, state, layout density, behaviour under edge
        conditions. Small decisions that compound. The preference throughout: do less, but do it
        carefully.
      </p>
    </div>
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

  .bio-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 24px;
  }

  .bio-head {
    display: flex;
    align-items: center;
    gap: 14px;
    margin-bottom: 14px;
  }

  .bio-grid p {
    color: var(--onv);
  }

  .bio-grid b {
    color: var(--on);
  }

  @media (max-width: 900px) {
    .bio-grid {
      grid-template-columns: 1fr;
    }
  }
</style>
