<script lang="ts">
  import {
    About,
    Devices,
    Explore,
    Footer,
    Header,
    Hero,
    Interests,
    Listening,
    Macbook,
    Missing,
    Music,
    Phone,
    Projects,
    Setup,
    Sponsor,
    Stack,
    Writing,
  } from '$lib/features';
  import { MAC_APPS, MAC_SPECS } from '$lib/data/mac';
  import { PHONE_APPS, PHONE_SPECS } from '$lib/data/phone';
  import { router } from '$lib/stores/router.svelte';
  import { syncRouteSeo } from '$lib/utils';

  $effect(() => {
    syncRouteSeo(router.current);
  });

  $effect(() => {
    const stopRouter = router.listen();
    const blockSelect = (event: Event) => event.preventDefault();

    document.addEventListener('selectstart', blockSelect);

    return () => {
      stopRouter();
      document.removeEventListener('selectstart', blockSelect);
    };
  });
</script>

<div class="page-shell">
  <a href="#top" class="skip-link label">Skip to main content</a>
  <Header activeSection={router.current.navId} />

  <main id="top" class="wrap" class:subpage={router.current.id !== 'home'}>
    {#if router.current.id === 'home'}
      <Hero />
      <Explore />
      <Sponsor />
    {:else if router.current.id === 'about'}
      <About />
      <Stack />
      <Devices />
      <Interests />
    {:else if router.current.id === 'work'}
      <Projects />
    {:else if router.current.id === 'writing'}
      <Writing />
    {:else if router.current.id === 'music'}
      <Listening />
      <Music />
    {:else if router.current.id === 'mac'}
      <Setup
        id="mac"
        title="Mac"
        subtitle="My primary machine for writing code and building interfaces."
        specs={MAC_SPECS}
        appsTitle="Apps I use"
        apps={MAC_APPS}
      >
        {#snippet illustration()}
          <Macbook />
        {/snippet}
      </Setup>
    {:else if router.current.id === 'phone'}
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
    {:else}
      <Missing />
    {/if}
  </main>

  <Footer />
</div>

<style>
  .page-shell {
    min-height: 100vh;
    min-height: 100svh;
    display: flex;
    flex-direction: column;
  }

  main {
    flex: 1;
    width: 100%;
  }

  :global(:root.vt-active) main {
    view-transition-name: route-main;
  }

  main.subpage {
    padding-top: 0;
  }
</style>
