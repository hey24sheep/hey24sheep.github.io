import { defineConfig } from 'astro/config';
import { copyFile } from 'node:fs/promises';

// GitHub Pages serves dist/videoforge.html at /videoforge; this copy answers /videoforge/ too.
// Its canonical link still names /videoforge.
const videoforgeSlash = {
  name: 'videoforge-slash',
  hooks: {
    'astro:build:done': async ({ dir }) => copyFile(new URL('videoforge.html', dir), new URL('videoforge/index.html', dir)),
  },
};

export default defineConfig({
  site: 'https://hey24sheep.com',
  // page.astro builds page.html, so GitHub Pages serves /videoforge without a redirect to /videoforge/.
  build: { format: 'preserve' },
  redirects: {
    '/projects': '/#inventory',
  },
  // Code colours become CSS variables (--shiki-dark), so the docs set their own code background.
  markdown: { shikiConfig: { themes: { dark: 'github-dark-default' }, defaultColor: false } },
  integrations: [videoforgeSlash],
});
