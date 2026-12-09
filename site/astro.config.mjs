import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://hey24sheep.com',
  // page.astro builds page.html, so GitHub Pages serves /videoforge without a redirect to /videoforge/.
  build: { format: 'preserve' },
  redirects: {
    '/projects': '/#inventory',
  },
});
