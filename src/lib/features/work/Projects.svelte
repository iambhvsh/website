<script lang="ts">
  import type { Component } from 'svelte';
  import {
    Icon,
    Section,
    Split,
    Subhero,
    type SplitMenuItem,
    type SubheroChip,
  } from '#lib/ui/index.ts';
  import { PROJECT_CATEGORIES, PROJECTS } from '#lib/data/index.ts';
  import type { ProjectCategory } from '#lib/types/index.ts';
  import { SITE } from '#lib/config/index.ts';
  import AndroidIcon from '~icons/material-symbols/android';
  import AppsIcon from '~icons/material-symbols/apps';
  import GridViewIcon from '~icons/material-symbols/grid-view-outline-rounded';
  import LanguageIcon from '~icons/material-symbols/language';
  import Project from './Project.svelte';

  const CATEGORY_ICONS: Record<ProjectCategory, Component> = {
    All: AppsIcon,
    Web: LanguageIcon,
    Android: AndroidIcon,
  };

  let activeCategory = $state<ProjectCategory>('All');

  const filteredProjects = $derived(
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory)
  );

  function countFor(category: ProjectCategory): number {
    return category === 'All'
      ? PROJECTS.length
      : PROJECTS.filter((p) => p.category === category).length;
  }

  function jumpToCategory(category: ProjectCategory) {
    activeCategory = category;
    document.getElementById('projects-list')?.scrollIntoView({ behavior: 'smooth' });
  }

  const categoryChips: readonly SubheroChip[] = PROJECT_CATEGORIES.map((category) => ({
    label: category,
    value: `${countFor(category)} projects`,
    icon: CATEGORY_ICONS[category],
    onclick: () => jumpToCategory(category),
  }));

  const projectActionItems: readonly SplitMenuItem[] = [
    {
      label: 'Full archive',
      subtitle: 'work.iambhvsh.in',
      icon: GridViewIcon,
      href: SITE.workUrl,
      external: true,
    },
  ];
</script>

<Section id="work">
  <Subhero
    class="work-hero"
    eyebrow="Work"
    title="Work"
    subtitle="A collection of web interfaces, Android apps, and small tools I’ve built."
    chips={categoryChips}
    icon={GridViewIcon}
    initialShape={1}
    scrollHref="#projects-list"
    scrollLabel="Browse projects"
  />

  <div id="projects-list" class="projects-body">
    <div class="projects-toolbar">
      <h2 class="tl flex600">Projects</h2>
      <Split
        label="More on GitHub"
        variant="tonal"
        href={SITE.githubUrl}
        external
        menuLabel="More project links"
        items={projectActionItems}
      >
        {#snippet leadingIcon()}
          <Icon name="github" />
        {/snippet}
      </Split>
    </div>

    <div class="masonry">
      {#each filteredProjects as project, i (project.name)}
        <div class="masonry-item">
          <Project {project} index={i} />
        </div>
      {/each}
    </div>
  </div>
</Section>

<style>
  :global(#work.page-section) {
    padding-top: 0 !important;
  }

  :global(.work-hero .visual-shape) {
    --shape-fill: var(--sc);
    color: var(--onsc);
  }

  .projects-body {
    padding-top: 32px;
  }

  .projects-toolbar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    margin-bottom: 24px;
  }
</style>
