<script lang="ts">
  import { Section, Split, Subhero, type SplitMenuItem } from '#lib/ui/index.ts';
  import { SITE } from '#lib/config/index.ts';
  import { fetchWritingPosts } from '#lib/api/index.ts';
  import type { WritingPost } from '#lib/types/index.ts';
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

  let { initialPosts }: { initialPosts: readonly WritingPost[] } = $props();
  let refreshedPosts = $state<WritingPost[]>();
  const posts = $derived(refreshedPosts ?? initialPosts);

  $effect(() => {
    const controller = new AbortController();
    void fetchWritingPosts(controller.signal)
      .then((items) => {
        if (!controller.signal.aborted && items.length) refreshedPosts = items;
      })
      .catch(() => {});
    return () => controller.abort();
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

    {#if posts.length > 0}
      <div class="masonry">
        {#each posts as post, i (post.link)}
          <div class="masonry-item">
            <Post {post} index={i} />
          </div>
        {/each}
      </div>
    {:else}
      <p class="bm fallback">Read the latest posts on the writing site.</p>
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

  .fallback {
    color: var(--onv);
  }
</style>
