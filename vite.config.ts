import { sveltekit } from '@sveltejs/kit/vite';
import Icons from 'unplugin-icons/vite';
import { defineConfig } from 'vite';
import adapter from '@sveltejs/adapter-vercel';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

const appTemplate = readFileSync(new URL('./src/app.html', import.meta.url), 'utf8');
const themeBootstrap = appTemplate.match(/<script id="theme-bootstrap">([\s\S]*?)<\/script>/)?.[1];
if (!themeBootstrap) throw new Error('Missing theme bootstrap in src/app.html');
const themeHash = createHash('sha256')
  .update(themeBootstrap.replace(/\r\n?/g, '\n'))
  .digest('base64');

const svelteConfig = {
  preprocess: vitePreprocess(),
  adapter: adapter({ runtime: 'nodejs24.x' }),
  csp: {
    mode: 'auto',
    directives: {
      'default-src': ['self'],
      'script-src': ['self', `sha256-${themeHash}`],
      'style-src': ['self', 'unsafe-inline'],
      'img-src': [
        'self',
        'data:',
        'https://*.iambhvsh.in',
        'https://*.mzstatic.com',
        'https://*.wikimedia.org',
        'https://*.wikipedia.org',
        'https://*.freetls.fastly.net',
        'https://*.akamaized.net',
      ],
      'connect-src': [
        'self',
        'https://writing.iambhvsh.in',
        'https://itunes.apple.com',
        'https://en.wikipedia.org',
        'https://lrclib.net',
        'https://unison.betterlyrics.org',
      ],
      'media-src': ['self', 'https://*.itunes.apple.com', 'https://*.mzstatic.com'],
      'object-src': ['none'],
      'frame-ancestors': ['none'],
      'base-uri': ['self'],
    },
  },
} satisfies NonNullable<Parameters<typeof sveltekit>[0]>;

export default defineConfig({
  plugins: [
    sveltekit(svelteConfig),
    Icons({
      compiler: 'svelte',
      defaultClass: 'ms-icon',
      defaultStyle: 'width: 1em; height: 1em; display: inline-block; flex: none;',
    }),
  ],
  build: {
    assetsInlineLimit: (file) => (file.endsWith('.woff2') ? false : undefined),
  },
});
