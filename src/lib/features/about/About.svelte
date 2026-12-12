<script lang="ts">
  import { Badge, DetailList, Section, Subhero } from '#lib/ui/index.ts';
  import { SITE } from '#lib/config/index.ts';
  import { BADGE_REST_SHAPES } from '#lib/utils/index.ts';
  import PersonIcon from '~icons/material-symbols/person-outline-rounded';
  import SchoolIcon from '~icons/material-symbols/school-outline-rounded';
  import LanguageIcon from '~icons/material-symbols/language';
  import LightbulbIcon from '~icons/material-symbols/lightbulb-outline-rounded';

  const DETAILS = [
    { label: 'Based in', value: SITE.location },
    { label: 'Degree', value: 'BSc IT' },
  ] as const;
</script>

<Section id="about">
  <Subhero
    title="About me"
    subtitle="I study information technology and focus on frontend development."
    icon={PersonIcon}
    initialShape={0}
    scrollHref="#profile-details"
    scrollLabel="Profile details"
  />
</Section>

<Section id="profile-details" title="Profile details">
  <DetailList items={DETAILS} />
</Section>

<Section id="bio" title="Background">
  <div class="bio-grid">
    <div>
      <div class="bio-head">
        <Badge shape={BADGE_REST_SHAPES[0]}><SchoolIcon /></Badge>
        <h3 class="tl flex600">Education</h3>
      </div>
      <p class="bl inline">
        I’m pursuing a Bachelor of Science in Information Technology alongside independent work on
        websites, Android apps, and developer tools.
      </p>
    </div>
    <div>
      <div class="bio-head">
        <Badge shape={BADGE_REST_SHAPES[1]}><LightbulbIcon /></Badge>
        <h3 class="tl flex600">How I started</h3>
      </div>
      <p class="bl inline">
        I got interested in technology early and learned on my own. Over time, my attention turned
        to how software feels to use.
      </p>
    </div>
    <div>
      <div class="bio-head">
        <Badge shape={BADGE_REST_SHAPES[2]}><LanguageIcon /></Badge>
        <h3 class="tl flex600">Frontend focus</h3>
      </div>
      <p class="bl inline">
        I pay particular attention to layout, transition timing, and how an interface handles
        unexpected states.
      </p>
    </div>
  </div>
</Section>

<style>
  :global(#about.page-section) {
    padding-top: 0 !important;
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

  @media (max-width: 900px) {
    .bio-grid {
      grid-template-columns: 1fr;
    }
  }
</style>
