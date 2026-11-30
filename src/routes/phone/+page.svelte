<script lang="ts">
  import { Phone, Setup } from '#lib/features/setup/index.ts';
  import { PHONE_APPS, PHONE_SPECS } from '#lib/data/phone.ts';
</script>

<Setup
  id="phone"
  title="Phone"
  subtitle="My daily Android phone and the place where I use my own apps."
  specs={PHONE_SPECS}
  appsTitle="Apps I use"
  apps={PHONE_APPS}
>
  {#snippet illustration()}
    <Phone />
  {/snippet}
</Setup>
