<script lang="ts">
  import { Listening, Music } from '#lib/features/music/index.ts';
  import type { PageProps } from './$types';

  let { data }: PageProps = $props();
</script>

<Listening snapshot={data.snapshot} />
<Music />
