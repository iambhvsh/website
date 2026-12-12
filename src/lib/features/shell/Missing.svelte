<script lang="ts">
  import { Button, Section, Shape } from '#lib/ui/index.ts';
  import { NAV_ITEMS } from '#lib/config/index.ts';
  import { goto } from '$app/navigation';
  import { page } from '$app/state';
  import { HERO_SHAPE_CYCLE } from '#lib/utils/index.ts';
  import ArrowBackIcon from '~icons/material-symbols/arrow-back-rounded';
  import HomeIcon from '~icons/material-symbols/home-rounded';

  let shapeIdx = $state(2);

  function cycleShape() {
    shapeIdx = (shapeIdx + 1) % HERO_SHAPE_CYCLE.length;
  }

  function goBack() {
    if (typeof window !== 'undefined' && window.history.length > 1) {
      window.history.back();
      return;
    }
    void goto('/');
  }
</script>

<Section id="not-found">
  <div class="missing-hero">
    <div class="hero-left">
      <h1 class="hero missing-title">Page not found</h1>

      <div class="row acts">
        <Button href="/">
          {#snippet icon()}
            <HomeIcon />
          {/snippet}
          Go home
        </Button>

        <Button variant="tonal" onclick={goBack}>
          {#snippet icon()}
            <ArrowBackIcon />
          {/snippet}
          Go back
        </Button>
      </div>
    </div>

    <div class="hero-visual" role="presentation" onpointerenter={cycleShape} onclick={cycleShape}>
      <div class="stage surface-morph">
        <Shape shape={HERO_SHAPE_CYCLE[shapeIdx]} spring="default" class="visual-shape">
          <span class="hero code-mark" aria-hidden="true">404</span>
        </Shape>
      </div>
    </div>
  </div>
</Section>

<Section id="available-pages" title="Available pages">
  <p class="missing-sub">
    Error 404. The page at <code>{page.url.pathname}</code> may have moved.
  </p>
  <nav class="quick-nav" aria-label="Available pages">
    {#each NAV_ITEMS as item (item.href)}
      <a href={item.href}>{item.label}</a>
    {/each}
  </nav>
</Section>

<style>
  :global(#not-found.page-section) {
    padding-top: 48px !important;
  }

  .missing-hero {
    min-height: calc(100svh - 140px);
    display: grid;
    grid-template-columns: 1.1fr 0.9fr;
    align-items: center;
    align-content: center;
    gap: 48px;
    padding: 20px 0 40px;
  }

  .hero-left {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 18px;
    min-width: 0;
  }

  .missing-title {
    font-size: clamp(42px, 6.8vw, 76px);
    line-height: 0.94;
    letter-spacing: -0.025em;
  }

  .missing-sub {
    font-size: clamp(16px, 1.8vw, 19px);
    color: var(--onv);
    line-height: 1.6;
  }

  .missing-sub code {
    color: var(--on);
    overflow-wrap: anywhere;
  }

  .quick-nav {
    display: flex;
    flex-wrap: wrap;
    gap: 8px 24px;
    margin-top: 12px;
  }

  .quick-nav a {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    color: var(--p);
    text-underline-offset: 3px;
  }

  .stage {
    width: 100%;
    max-width: 360px;
    aspect-ratio: 1;
    display: grid;
    place-items: center;
    background:
      radial-gradient(
        circle at 50% 45%,
        color-mix(in srgb, var(--tc) 34%, transparent),
        transparent 70%
      ),
      var(--sf);
    border-radius: var(--r-2xl);
  }

  .stage :global(.visual-shape) {
    width: 240px;
    height: 240px;
  }

  .code-mark {
    font-size: 64px;
    line-height: 1;
    letter-spacing: -0.04em;
  }

  @media (max-width: 860px) {
    .missing-hero {
      min-height: 100svh;
      grid-template-columns: 1fr;
      gap: 20px;
      padding: var(--hero-pad-mobile);
    }

    .stage {
      width: 100%;
      max-width: 440px;
      height: auto;
      margin: 0 auto;
      aspect-ratio: auto;
      padding: 0;
      background: transparent;
    }

    .stage :global(.visual-shape) {
      width: 172px;
      height: 172px;
    }

    .code-mark {
      font-size: 46px;
    }

    .hero-left {
      align-items: center;
      text-align: center;
      gap: 14px;
    }

    .acts {
      justify-content: center;
    }
  }

  @media (max-width: 640px) {
    :global(#not-found.page-section) {
      padding-top: 20px !important;
    }
  }
</style>
