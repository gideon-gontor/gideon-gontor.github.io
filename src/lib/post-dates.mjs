import { readdirSync, readFileSync } from 'node:fs';

const folder = new URL('../content/blog/', import.meta.url);

/** Maps each article's URL path to its last change (updated, or published), for the sitemap. */
export function postDates() {
  const dates = new Map();
  for (const file of readdirSync(folder)) {
    if (!/\.mdx?$/.test(file)) continue;
    const text = readFileSync(new URL(file, folder), 'utf8');
    const field = (name) => text.match(new RegExp(`^${name}:\\s*(\\d{4}-\\d{2}-\\d{2})`, 'm'))?.[1];
    const date = field('updated') ?? field('published');
    if (date) dates.set(`/blog/${file.replace(/\.mdx?$/, '')}/`, date);
  }
  return dates;
}
