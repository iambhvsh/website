<script lang="ts">
  import { Button, Icon, Scroll } from '#lib/ui/index.ts';
  import { SITE } from '#lib/config/index.ts';
  import ArrowDownwardIcon from '~icons/material-symbols/arrow-downward-rounded';
  import LocationOnIcon from '~icons/material-symbols/location-on-outline-rounded';
  import MailIcon from '~icons/material-symbols/mail-outline-rounded';
  import Portrait from './Portrait.svelte';
</script>

<section class="heroSec" id="top">
  <div class="hero-left">
    <span class="greet-pill label">Hello, I’m</span>

    <h1 class="hero h">{SITE.fullName}</h1>

    <p class="lead inline">
      I’m an IT student and developer building <b>web interfaces</b>, developer tools, and small
      systems.
    </p>

    <span class="label meta-pill tonal-surf">
      <LocationOnIcon aria-hidden="true" />
      <span>{SITE.location}</span>
    </span>

    <div class="row acts">
      <Button href="#explore">
        {#snippet icon()}
          <ArrowDownwardIcon />
        {/snippet}
        Explore
      </Button>
      <Button variant="tonal" href="mailto:{SITE.email}">
        {#snippet icon()}
          <MailIcon />
        {/snippet}
        Say hello
      </Button>
      <Button variant="tonal" iconOnly href={SITE.githubUrl} external ariaLabel="GitHub">
        {#snippet icon()}
          <Icon name="github" />
        {/snippet}
      </Button>
    </div>
  </div>

  <div class="hero-visual">
    <Portrait />
  </div>

  <div class="hero-scroll">
    <Scroll href="#explore" label="Explore" />
  </div>
</section>

<style>
  .heroSec {
    position: relative;
    min-height: 100vh;
    min-height: 100svh;
    padding: var(--hero-pad-desktop);
    display: grid;
    gap: 48px;
    align-items: center;
    align-content: center;
    grid-template-columns: 1.15fr 0.85fr;
  }

  .hero-left {
    align-items: flex-start;
    gap: 24px;
  }

  .greet-pill {
    display: inline-flex;
    align-items: center;
    padding: 6px 14px;
    border-radius: var(--r-full);
    background: var(--pc);
    color: var(--onpc);
  }

  .hero.h {
    font-size: clamp(48px, 8.8vw, 96px);
    line-height: 0.94;
    letter-spacing: -0.025em;
  }

  .lead {
    font-size: clamp(18px, 2.2vw, 22px);
    color: var(--onv);
    max-width: 34ch;
  }

  .meta-pill {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    padding: 6px 12px;
    border-radius: var(--r-full);
  }

  .meta-pill :global(.ms-icon) {
    font-size: 15px;
  }

  .meta-pill.tonal-surf {
    background: var(--sf2);
    color: var(--onv);
  }

  @media (max-width: 860px) {
    .heroSec {
      grid-template-columns: 1fr;
      gap: 24px;
      padding: var(--hero-pad-mobile);
    }

    .hero-left {
      align-items: center;
      gap: 16px;
    }

    .acts {
      justify-content: center;
    }
  }
</style>
