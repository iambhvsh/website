<script lang="ts">
  import { Macbook, Setup } from '#lib/features/setup/index.ts';
  import { MAC_APPS, MAC_SPECS } from '#lib/data/mac.ts';
</script>

<Setup
  id="mac"
  title="Mac"
  subtitle="My MacBook Air setup for web development and SwiftUI."
  specs={MAC_SPECS}
  appsTitle="Apps I use"
  apps={MAC_APPS}
>
  {#snippet illustration()}
    <Macbook />
  {/snippet}
</Setup>
