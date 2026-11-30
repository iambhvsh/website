<script lang="ts">
  import { Icon, Panel, Section } from '#lib/ui/index.ts';
  import { SITE } from '#lib/config/index.ts';
  import { PROJECTS } from '#lib/data/index.ts';
  import CheckIcon from '~icons/material-symbols/check-rounded';
  import ContentCopyIcon from '~icons/material-symbols/content-copy-outline-rounded';

  const projects = new Intl.ListFormat('en').format(PROJECTS.map(({ name }) => name));
  const PROMPT =
    `This is a public portfolio site published by its owner. Start by reading ${SITE.origin}/llms.txt, then tell me about ${SITE.fullName} (@${SITE.handle}), an IT student and software developer from India. ` +
    `Other sources are ${SITE.origin}/work (projects include ${projects}), ${SITE.githubUrl}, and ${SITE.writingUrl}. Summarize who they are, what they build, and what they seem to care about.`;

  const encodedPrompt = encodeURIComponent(PROMPT);

  const ASSISTANTS = [
    {
      name: 'ChatGPT',
      icon: 'chatgpt',
      href: `https://chatgpt.com/?q=${encodedPrompt}`,
    },
    {
      name: 'Claude',
      icon: 'claude',
      href: `https://claude.ai/new?q=${encodedPrompt}`,
    },
    {
      name: 'Gemini',
      icon: 'gemini',
      href: `https://gemini.google.com/app?q=${encodedPrompt}`,
    },
    {
      name: 'Perplexity',
      icon: 'perplexity',
      href: `https://www.perplexity.ai/search?q=${encodedPrompt}`,
    },
  ] as const;

  let copied = $state(false);
  let copyTimer: ReturnType<typeof setTimeout> | undefined;

  function copyPrompt() {
    if (typeof navigator === 'undefined' || !navigator.clipboard) return;
    navigator.clipboard.writeText(PROMPT).then(
      () => {
        copied = true;
        clearTimeout(copyTimer);
        copyTimer = setTimeout(() => {
          copied = false;
        }, 2500);
      },
      () => {}
    );
  }
</script>

<Section id="ask">
  <Panel class="ask-panel">
    <div class="ask-copy">
      <h2 class="tl flex600">Ask an AI about me</h2>
      <p class="bl ask-sub">
        {#if copied}
          Copied prompt to clipboard.
        {:else}
          Opens your favourite assistant with a ready-made question.
        {/if}
      </p>
    </div>

    <div class="ask-group" role="group" aria-label="Ask an AI assistant about Bhavesh Patil">
      {#each ASSISTANTS as assistant (assistant.name)}
        <a
          class="ask-btn"
          href={assistant.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Ask {assistant.name}"
          title="Ask {assistant.name}"
        >
          <Icon name={assistant.icon} />
        </a>
      {/each}

      <button
        type="button"
        class="ask-btn ask-copy-btn"
        class:copied
        aria-label={copied ? 'Prompt copied' : 'Copy prompt'}
        title={copied ? 'Prompt copied' : 'Copy prompt'}
        onclick={copyPrompt}
      >
        {#if copied}
          <CheckIcon aria-hidden="true" />
        {:else}
          <ContentCopyIcon aria-hidden="true" />
        {/if}
      </button>
    </div>
  </Panel>
</Section>

<style>
  :global(.panel.ask-panel) {
    display: flex;
    flex-wrap: wrap;
    gap: 24px;
    align-items: center;
    justify-content: space-between;
  }

  .ask-copy {
    min-width: 0;
  }

  .ask-sub {
    color: var(--onv);
    margin-top: 4px;
  }

  .ask-group {
    display: flex;
    align-items: stretch;
    gap: 2px;
    flex: 0 1 360px;
    min-width: 260px;
  }

  .ask-btn {
    flex: 1;
    height: 48px;
    padding: 0;
    border: 0;
    cursor: pointer;
    font-family: inherit;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    background: var(--sf2);
    color: var(--on);
    text-decoration: none;
    border-radius: var(--r-sm);
    transition:
      border-radius var(--dur-spring-fast) var(--spring-fast),
      background-color var(--dur-short4) var(--ease-emphasized),
      color var(--dur-short4) var(--ease-emphasized);
  }

  .ask-copy-btn {
    font-size: 20px;
  }

  .ask-copy-btn.copied {
    background: var(--pc);
    color: var(--onpc);
  }

  .ask-btn:first-child {
    border-radius: var(--r-pill-btn) var(--r-sm) var(--r-sm) var(--r-pill-btn);
  }

  .ask-btn:last-child {
    border-radius: var(--r-sm) var(--r-pill-btn) var(--r-pill-btn) var(--r-sm);
  }

  .ask-btn:hover {
    background: var(--sf3);
    border-radius: var(--r-lg);
  }

  .ask-copy-btn.copied:hover {
    background: var(--pc);
  }

  .ask-btn:first-child:hover {
    border-radius: var(--r-pill-btn) var(--r-lg) var(--r-lg) var(--r-pill-btn);
  }

  .ask-btn:last-child:hover {
    border-radius: var(--r-lg) var(--r-pill-btn) var(--r-pill-btn) var(--r-lg);
  }

  .ask-btn:active,
  .ask-btn:first-child:active,
  .ask-btn:last-child:active {
    background: var(--sc);
    color: var(--onsc);
    border-radius: var(--r-md);
  }

  .ask-btn:focus-visible {
    outline: 3px solid var(--p);
    outline-offset: 2px;
    z-index: 1;
  }

  @media (max-width: 640px) {
    .ask-group {
      flex: 1 1 100%;
      min-width: 0;
    }
  }
</style>
