<script lang="ts">
  import { Writing } from '#lib/features/writing/index.ts';
  import type { PageProps } from './$types';

  let { data }: PageProps = $props();
</script>

<Writing initialPosts={data.posts} />
