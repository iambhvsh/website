<script lang="ts">
  import { Icon, Section, Split, Subhero, type SplitMenuItem } from '#lib/ui/index.ts';
  import { PROJECT_CATEGORIES, PROJECTS } from '#lib/data/index.ts';
  import type { ProjectCategory } from '#lib/types/index.ts';
  import { SITE } from '#lib/config/index.ts';
  import GridViewIcon from '~icons/material-symbols/grid-view-outline-rounded';
  import Project from './Project.svelte';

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
    title="Work"
    subtitle="Web projects, Android apps, and developer tools."
    icon={GridViewIcon}
    initialShape={1}
    scrollHref="#projects-list"
    scrollLabel="Browse projects"
  />
</Section>

<Section id="projects-list">
  <div class="projects-toolbar">
    <h2 class="headline">Projects</h2>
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

  <div class="project-filters" role="group" aria-label="Filter projects by category">
    {#each PROJECT_CATEGORIES as category (category)}
      <button
        type="button"
        class="project-filter bl"
        aria-pressed={activeCategory === category}
        aria-controls="project-grid"
        onclick={() => (activeCategory = category)}
      >
        {category} <span>({countFor(category)})</span>
      </button>
    {/each}
  </div>

  <div id="project-grid" class="masonry">
    {#each filteredProjects as project, i (project.name)}
      <div class="masonry-item">
        <Project {project} index={i} />
      </div>
    {/each}
  </div>
</Section>

<style>
  :global(#work.page-section) {
    padding-top: 0 !important;
  }

  .projects-toolbar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    margin-bottom: 24px;
  }

  .project-filters {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin-bottom: 24px;
  }

  .project-filter {
    min-height: 44px;
    padding: 0 12px;
    border: 0;
    border-radius: var(--r-md);
    background: transparent;
    color: var(--onv);
    font-family: inherit;
    cursor: pointer;
  }

  .project-filter:hover {
    background: var(--sf);
    color: var(--on);
  }

  .project-filter[aria-pressed='true'] {
    background: var(--sc);
    color: var(--onsc);
  }

  .project-filter span {
    font-variant-numeric: tabular-nums;
  }
</style>
