import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { posts } from '../lib/content';
import { site } from '../site';

/** RSS feed of published posts. */
export const GET: APIRoute = async (context) =>
  rss({
    title: `${site.name}: articles`,
    description: site.description,
    site: context.site ?? context.url,
    items: (await posts()).map(({ id, data }) => ({
      title: data.title,
      description: data.description,
      pubDate: data.published,
      link: `/blog/${id}/`,
    })),
  });
