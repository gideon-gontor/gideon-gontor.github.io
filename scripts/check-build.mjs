import assert from 'node:assert/strict';
import { readdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';

const root = 'dist';
const required = ['index.html', 'blog/index.html', 'topics/index.html', 'projects/index.html', 'about/index.html', 'privacy/index.html', '404.html', 'rss.xml', 'robots.txt', 'sitemap-index.xml', 'share.png'];
const isFile = async (file) => (await stat(file).catch(() => null))?.isFile() ?? false;

for (const file of required) assert(await isFile(path.join(root, file)), `missing ${file}`);
const pages = (await readdir(root, { recursive: true })).filter((f) => f.endsWith('.html'));

const seen = { title: new Map(), description: new Map() };
const unique = (kind, value, page) => {
  assert(value, `${page}: no ${kind}`);
  assert(!seen[kind].has(value), `${page}: same ${kind} as ${seen[kind].get(value)}`);
  seen[kind].set(value, page);
};

let internal = 0;
let external = 0;
for (const page of pages) {
  const html = await readFile(path.join(root, page), 'utf8');
  const noindex = html.includes('content="noindex');

  unique('title', html.match(/<title>([^<]+)<\/title>/)?.[1], page);
  const description = html.match(/<meta name="description" content="([^"]*)"/)?.[1];
  if (!noindex) {
    unique('description', description, page);
    assert(description.length >= 50 && description.length <= 170, `${page}: description is ${description.length} characters`);
    assert(html.includes('<link rel="canonical"'), `${page}: no canonical link`);
  }
  assert.equal(html.match(/<h1[\s>]/g)?.length, 1, `${page}: needs exactly one h1`);
  for (const [, json] of html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)) JSON.parse(json);

  for (const [, link] of html.matchAll(/(?:href|src)="(\/(?!\/)[^"#? ]*)"/g)) {
    const target = path.join(root, link);
    assert((await isFile(target)) || (await isFile(path.join(target, 'index.html'))), `${page}: broken link ${link}`);
    internal += 1;
  }
  for (const [tag] of html.matchAll(/<a [^>]*href="https?:[^>]*>/g)) {
    assert(tag.includes('target="_blank"') && tag.includes('noopener'), `${page}: outside link opens in the same tab: ${tag}`);
    external += 1;
  }
}
console.log(`Checked ${pages.length} pages, ${internal} internal links and ${external} outside links.`);
