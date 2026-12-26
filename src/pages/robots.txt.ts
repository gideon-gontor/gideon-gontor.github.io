import type { APIRoute } from 'astro';

/** Built from `site` in astro.config.mjs so the sitemap address can't go stale. */
export const GET: APIRoute = ({ site }) =>
  new Response(`User-agent: *\nAllow: /\nSitemap: ${new URL('sitemap-index.xml', site)}\n`);
