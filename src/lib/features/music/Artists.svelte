<script lang="ts">
  import { Section, Shape } from '#lib/ui/index.ts';
  import { FAVORITE_ARTISTS, MUSIC_PREFERENCES } from '#lib/data/index.ts';
  import { ARTWORK_SHAPES, fetchArtistProfileImage } from '#lib/utils/index.ts';
  import PersonIcon from '~icons/material-symbols/person-outline-rounded';

  interface Props {
    getAvatar: (name: string) => string;
  }

  let { getAvatar }: Props = $props();
  let hoveredArtist = $state<number | null>(null);
  let cards = $state<HTMLDivElement>();
  let avatars = $state<Record<string, string>>({});
  let failedImages = $state<Record<string, string>>({});

  $effect(() => {
    if (!cards) return;
    const root = cards;
    const recordFailure = (image: HTMLImageElement) => {
      failedImages[image.alt] = image.getAttribute('src') ?? '';
    };
    const onImageError = (event: Event) => {
      if (event.target instanceof HTMLImageElement) recordFailure(event.target);
    };

    root.addEventListener('error', onImageError, true);
    for (const image of root.querySelectorAll('img')) {
      if (image.complete && !image.naturalWidth) recordFailure(image);
    }
    return () => root.removeEventListener('error', onImageError, true);
  });

  $effect(() => {
    if (!cards) return;
    const controller = new AbortController();
    const loadAvatars = async () => {
      const entries = await Promise.all(
        FAVORITE_ARTISTS.map(
          async ({ name }) =>
            [name, await fetchArtistProfileImage(name, controller.signal)] as const
        )
      );
      if (!controller.signal.aborted) avatars = Object.fromEntries(entries);
    };

    if (typeof IntersectionObserver === 'undefined') {
      void loadAvatars();
      return () => controller.abort();
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        void loadAvatars();
      },
      { rootMargin: '240px 0px' }
    );
    observer.observe(cards);
    return () => {
      observer.disconnect();
      controller.abort();
    };
  });
</script>

<Section id="artists" title="Artists I love">
  <p class="bl inline artist-intro">{MUSIC_PREFERENCES}</p>
  <div class="artist-cards" bind:this={cards}>
    {#each FAVORITE_ARTISTS as artist, i (artist.name)}
      {@const avatarUrl = avatars[artist.name] || getAvatar(artist.name)}
      <article
        class="artist-card surface-morph"
        onpointerenter={() => (hoveredArtist = i)}
        onpointerleave={() => (hoveredArtist = null)}
      >
        <Shape
          shape={ARTWORK_SHAPES[(i + (hoveredArtist === i ? 1 : 0)) % ARTWORK_SHAPES.length]}
          spring="fast"
          masked
          class="artist-avatar"
        >
          {#if avatarUrl && failedImages[artist.name] !== avatarUrl}
            <img
              src={avatarUrl}
              alt={artist.name}
              width="72"
              height="72"
              crossorigin="anonymous"
              referrerpolicy="no-referrer"
              loading="lazy"
              decoding="async"
            />
          {:else}
            <span class="art-fallback" aria-hidden="true">
              <PersonIcon />
            </span>
          {/if}
        </Shape>

        <div class="artist-body">
          <h3 class="tl flex600">{artist.name}</h3>
          <p class="bm artist-note">{artist.note}</p>
        </div>
      </article>
    {/each}
  </div>
</Section>

<style>
  .artist-intro {
    color: var(--onv);
    margin-bottom: 24px;
  }

  .artist-cards {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 16px;
  }

  .artist-card {
    display: flex;
    align-items: flex-start;
    gap: 20px;
    padding: 24px;
    border-radius: var(--r-card);
    background: var(--sf);
    transition:
      background-color var(--dur-med2) var(--ease-emphasized),
      border-radius var(--dur-spring-fast) var(--spring-fast);
  }

  .artist-card:hover {
    background: var(--sf2);
    border-radius: var(--r-card-hover);
  }

  .artist-card :global(.artist-avatar) {
    position: relative;
    width: 88px;
    height: 88px;
    flex: none;
    background: var(--pc);
    color: var(--onpc);
  }

  .artist-card:nth-child(even) :global(.artist-avatar) {
    background: var(--sc);
    color: var(--onsc);
  }

  .artist-card :global(.artist-avatar img) {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: 50% 20%;
    display: block;
  }

  .art-fallback {
    display: grid;
    place-items: center;
    width: 100%;
    height: 100%;
  }

  .artist-body {
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  .artist-note {
    color: var(--onv);
  }

  @media (max-width: 720px) {
    .artist-cards {
      grid-template-columns: 1fr;
    }

    .artist-card {
      padding: 20px;
      gap: 16px;
    }

    .artist-card :global(.artist-avatar) {
      width: 72px;
      height: 72px;
    }
  }
</style>
