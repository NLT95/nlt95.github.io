import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://nlt95.github.io',
  integrations: [sitemap()],
  trailingSlash: 'ignore',
});
