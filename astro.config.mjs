import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { rehypeExternalLinks } from './src/lib/external-links.mjs';
import { postDates } from './src/lib/post-dates.mjs';

const dates = postDates();

export default defineConfig({
  // Canonical links, RSS, robots.txt and the sitemap all use this address.
  // Change it to https://gontor.co.uk once that domain points at GitHub Pages.
  site: 'https://gideon-gontor.github.io',
  output: 'static',
  trailingSlash: 'always',
  integrations: [
    mdx(),
    sitemap({
      serialize: (item) => {
        const lastmod = dates.get(new URL(item.url).pathname);
        return lastmod ? { ...item, lastmod } : item;
      },
    }),
  ],
  markdown: { shikiConfig: { theme: 'github-dark' }, rehypePlugins: [rehypeExternalLinks] },
});
