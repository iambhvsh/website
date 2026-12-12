<script lang="ts">
  import { Phone, Setup } from '#lib/features/setup/index.ts';
  import { PHONE_APPS, PHONE_SPECS } from '#lib/data/phone.ts';
</script>

<Setup
  id="phone"
  title="Phone"
  subtitle="My Motorola Edge 50 Fusion runs PixelOS. It’s where I use the Android apps I build."
  specs={PHONE_SPECS}
  appsTitle="Apps I use"
  apps={PHONE_APPS}
>
  {#snippet illustration()}
    <Phone />
  {/snippet}
</Setup>
