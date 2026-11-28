<script lang="ts">
  import { Loader, Section, Split, Subhero, type SplitMenuItem } from '$lib/ui';
  import { SITE } from '$lib/config';
  import { fetchWritingPosts } from '$lib/api';
  import type { WritingPost } from '$lib/types';
  import EditNoteIcon from '~icons/material-symbols/edit-note-rounded';
  import RssFeedIcon from '~icons/material-symbols/rss-feed-rounded';
  import Post from './Post.svelte';

  const WRITING_CHIPS = [
    { label: 'Topics', value: 'Design & Code', icon: EditNoteIcon },
    { label: 'Feed', value: 'RSS available', icon: RssFeedIcon },
  ] as const;

  const writingMenuItems: readonly SplitMenuItem[] = [
    {
      label: 'RSS feed',
      subtitle: 'writing.iambhvsh.in/rss.xml',
      icon: RssFeedIcon,
      href: `${SITE.writingUrl}/rss.xml`,
      external: true,
    },
  ];

  let posts = $state<WritingPost[]>([]);
  let error = $state(false);
  let loading = $state(true);

  $effect(() => {
    let cancelled = false;
    loading = true;
    fetchWritingPosts()
      .then((items) => {
        if (!cancelled) {
          posts = items;
          error = items.length === 0;
        }
      })
      .catch(() => {
        if (!cancelled && posts.length === 0) {
          error = true;
        }
      })
      .finally(() => {
        if (!cancelled) {
          loading = false;
        }
      });

    return () => {
      cancelled = true;
    };
  });
</script>

<Section id="writing">
  <Subhero
    class="writing-hero"
    eyebrow="Writing"
    title="Writing"
    subtitle="Essays, notes, and posts on software, interfaces, and things I’m learning."
    chips={WRITING_CHIPS}
    icon={EditNoteIcon}
    initialShape={2}
    scrollHref="#posts-list"
    scrollLabel="All posts"
  />

  <div id="posts-list" class="posts-body">
    <div class="posts-toolbar">
      <h2 class="tl flex600">Posts</h2>
      <Split
        label="All writing"
        variant="tonal"
        href={SITE.writingUrl}
        external
        menuLabel="More writing options"
        items={writingMenuItems}
      >
        {#snippet leadingIcon()}
          <EditNoteIcon />
        {/snippet}
      </Split>
    </div>

    {#if loading && posts.length === 0}
      <div class="loading-row">
        <Loader label="Loading latest writing…" />
      </div>
    {:else if posts.length > 0}
      <div class="masonry">
        {#each posts as post, i (post.link)}
          <div class="masonry-item">
            <Post {post} index={i} />
          </div>
        {/each}
      </div>
    {:else if error}
      <p class="bm fallback">Couldn’t load writing right now.</p>
    {/if}
  </div>
</Section>

<style>
  :global(#writing.page-section) {
    padding-top: 0 !important;
  }

  :global(.writing-hero .visual-shape) {
    --shape-fill: var(--tc);
    color: var(--ontc);
  }

  .posts-body {
    padding-top: 32px;
  }

  .posts-toolbar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    margin-bottom: 24px;
  }

  .loading-row {
    min-height: 360px;
    padding: 16px 0;
    display: flex;
    align-items: flex-start;
  }

  .fallback {
    color: var(--onv);
  }
</style>
