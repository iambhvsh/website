<script lang="ts">
  import { Shape } from '#lib/ui/index.ts';
  import { SITE } from '#lib/config/index.ts';
  import { HERO_SHAPE_CYCLE, prewarmMorphCycle } from '#lib/utils/index.ts';

  const PROFILE_IMAGE = '/media/portrait.jpg';
  let imgError = $state(false);
  let portrait = $state<HTMLImageElement>();

  let shapeIndex = $state(0);
  const activeShape = $derived(HERO_SHAPE_CYCLE[shapeIndex]);

  let stageEl = $state<HTMLElement | undefined>(undefined);
  let visible = $state(true);
  let timer: ReturnType<typeof setInterval> | undefined;

  function nextShape() {
    shapeIndex = (shapeIndex + 1) % HERO_SHAPE_CYCLE.length;
  }

  function resetCycle() {
    if (timer) clearInterval(timer);
    if (
      !visible ||
      (typeof document !== 'undefined' && document.hidden) ||
      (typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches)
    ) {
      return;
    }
    timer = setInterval(nextShape, 3200);
  }

  function advance() {
    nextShape();
    resetCycle();
  }

  $effect(() => {
    if (!portrait) return;
    const image = portrait;
    const showInitials = () => (imgError = true);
    image.addEventListener('error', showInitials);
    if (image.complete && !image.naturalWidth) showInitials();
    return () => image.removeEventListener('error', showInitials);
  });

  $effect(() => {
    const cancelPrewarm = prewarmMorphCycle(HERO_SHAPE_CYCLE);
    return () => cancelPrewarm();
  });

  $effect(() => {
    if (!stageEl || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver((entries) => {
      visible = entries[0]?.isIntersecting ?? true;
    });
    io.observe(stageEl);
    return () => io.disconnect();
  });

  $effect(() => {
    resetCycle();
    return () => {
      if (timer) clearInterval(timer);
    };
  });
</script>

<div class="portrait-stage" bind:this={stageEl}>
  <button
    type="button"
    class="shapeBox"
    aria-label="Morphing Material shape"
    onclick={advance}
    onpointerenter={advance}
  >
    <Shape shape={activeShape} spring="default" masked class="hero-shape hero">
      {#if !imgError}
        <img
          bind:this={portrait}
          src={PROFILE_IMAGE}
          alt={SITE.fullName}
          width="280"
          height="280"
          fetchpriority="high"
          referrerpolicy="no-referrer"
          class="profile-img"
        />
      {/if}
      <span class="initials" aria-hidden={!imgError}>{SITE.initials}</span>
    </Shape>
  </button>
</div>

<style>
  .portrait-stage {
    width: 100%;
    max-width: 380px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 22px;
  }

  .shapeBox {
    position: relative;
    aspect-ratio: 1;
    width: 100%;
    max-width: 260px;
    cursor: pointer;
    border: 0;
    padding: 0;
    background: transparent;
    -webkit-tap-highlight-color: transparent;
  }

  .shapeBox:focus-visible {
    outline: 3px solid var(--p);
    outline-offset: 8px;
    border-radius: var(--r-xl-inc);
  }

  .shapeBox :global(.hero-shape) {
    width: 100%;
    height: 100%;
    background: var(--pc);
    color: var(--onpc);
    font-size: clamp(38px, 8vw, 96px);
    transition:
      background var(--dur-med4) var(--ease-emphasized),
      color var(--dur-med4) var(--ease-emphasized);
  }

  .shapeBox:hover :global(.hero-shape) {
    background: var(--p);
    color: var(--onp);
  }

  .profile-img {
    position: absolute;
    inset: 0;
    z-index: 1;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .initials {
    position: relative;
    z-index: 0;
  }

  @media (max-width: 860px) {
    .portrait-stage {
      max-width: 440px;
      margin: 0 auto;
      gap: 0;
      justify-content: center;
    }

    .shapeBox {
      max-width: 172px;
    }
  }
</style>
