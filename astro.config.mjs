import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  // Canonical links, RSS, robots.txt and the sitemap all use this address.
  // Change it to https://gontor.co.uk once that domain points at GitHub Pages.
  site: 'https://gideon-gontor.github.io',
  output: 'static',
  trailingSlash: 'always',
  integrations: [mdx(), sitemap()],
  markdown: { shikiConfig: { theme: 'github-dark' } },
});
