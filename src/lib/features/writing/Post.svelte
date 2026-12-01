<script lang="ts">
  import { Card } from '#lib/ui/index.ts';
  import ArrowOutwardIcon from '~icons/material-symbols/arrow-outward-rounded';
  import EditNoteIcon from '~icons/material-symbols/edit-note-rounded';
  import type { WritingPost } from '#lib/types/index.ts';

  interface Props {
    post: WritingPost;
  }

  let { post }: Props = $props();
</script>

<Card href={post.link} external compact class="setup-card">
  {#if post.image}
    <div class="post-banner">
      <img
        src={post.image}
        alt={post.title}
        loading="lazy"
        decoding="async"
        referrerpolicy="no-referrer"
      />
    </div>
  {:else}
    <div class="icon-stage">
      <span class="post-icon" aria-hidden="true">
        <EditNoteIcon />
      </span>
    </div>
  {/if}

  <div class="post-meta">
    <div class="post-top">
      {#if post.formattedDate}
        <time class="label post-cat" datetime={post.publishedAt}>{post.formattedDate}</time>
      {/if}
      <ArrowOutwardIcon class="ext-icon" aria-hidden="true" />
    </div>

    <h3 class="tl flex600 title">{post.title}</h3>

    {#if post.description}
      <p class="bm post-desc">{post.description}</p>
    {/if}

    {#if post.categories.length}
      <div class="cats label">
        {#each post.categories as cat (cat)}
          <span>{cat}</span>
        {/each}
      </div>
    {/if}
  </div>
</Card>

<style>
  :global(.card.setup-card) {
    padding: 12px;
    gap: 14px;
  }

  .post-banner {
    width: 100%;
    aspect-ratio: 16 / 9;
    max-height: 210px;
    border-radius: var(--r-lg);
    overflow: hidden;
    background: var(--sf2);
  }

  .post-banner img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }

  .post-icon {
    display: grid;
    place-items: center;
  }

  .post-icon :global(.ms-icon) {
    font-size: 40px;
  }

  .post-meta {
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 0 8px 8px;
  }

  .post-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }

  .post-cat {
    display: inline-flex;
    align-items: center;
    padding: 3px 10px;
    border-radius: var(--r-full);
    background: var(--sf2);
    color: var(--onv);
  }

  :global(.card.setup-card .ext-icon) {
    color: var(--onv);
    font-size: 18px;
    flex: none;
    transition: color var(--dur-short4) var(--ease-emphasized);
  }

  :global(.card.setup-card:hover .ext-icon) {
    color: var(--p);
  }

  .title {
    overflow-wrap: anywhere;
  }

  .post-desc {
    color: var(--onv);
  }

  .cats {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    padding-top: 2px;
  }

  .cats span {
    padding: 3px 10px;
    background: var(--sf2);
    color: var(--onv);
    border-radius: var(--r-full);
  }

  @media (max-width: 640px) {
    .post-banner img {
      max-height: 180px;
    }

    .icon-stage {
      height: 96px;
    }
  }
</style>
