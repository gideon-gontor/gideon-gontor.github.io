// Turns the built site in dist/ into forwarding pages in redirects/, one for each address.
// GitHub Pages can't send a 301, so each page uses an instant meta refresh and a canonical link.
import { copyFile, mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';

const OLD_SITE = 'https://gideon-gontor.github.io';
const NEW_SITE = 'https://gontor.co.uk';
const SOURCE = 'dist';
const OUTPUT = 'redirects';

/** @param {string} target @returns {string} */
const forwardingPage = (target) => `<!doctype html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width">
<title>Gideon Gontor has moved to gontor.co.uk</title>
<link rel="canonical" href="${target}">
<script>location.replace(${JSON.stringify(target)} + location.search + location.hash)</script>
<meta http-equiv="refresh" content="0; url=${target}">
</head>
<body>
<p>This page is now at <a href="${target}">${target}</a>.</p>
</body>
</html>
`;

// An unknown address keeps its path, in case the page exists on the new site.
const notFoundPage = `<!doctype html>
<html lang="en-GB">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width">
<meta name="robots" content="noindex">
<title>Gideon Gontor has moved to gontor.co.uk</title>
<script>location.replace(${JSON.stringify(NEW_SITE)} + location.pathname + location.search + location.hash)</script>
</head>
<body>
<p>My site is now at <a href="${NEW_SITE}/">${NEW_SITE}</a>.</p>
</body>
</html>
`;

/** @param {string} path @param {string} text */
async function save(path, text) {
  const file = join(OUTPUT, path);
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, text);
}

const files = (await readdir(SOURCE, { recursive: true })).map((file) => file.replaceAll('\\', '/'));
const pages = files.filter((file) => file === 'index.html' || file.endsWith('/index.html'));
if (!pages.includes('index.html')) throw new Error(`No home page in ${SOURCE}/. Run "npm run build" first.`);

await rm(OUTPUT, { recursive: true, force: true });
for (const page of pages) {
  await save(page, forwardingPage(`${NEW_SITE}/${page.slice(0, -'index.html'.length)}`));
}
await save('404.html', notFoundPage);
await save('robots.txt', 'User-agent: *\nAllow: /\n');
// Feed readers don't follow a forwarding page, so the feed stays, with its links on the new site.
await save('rss.xml', (await readFile(join(SOURCE, 'rss.xml'), 'utf8')).replaceAll(OLD_SITE, NEW_SITE));
// Links already shared on LinkedIn still show this picture.
await copyFile(join(SOURCE, 'share.png'), join(OUTPUT, 'share.png'));

process.stdout.write(`${pages.length} forwarding pages written to ${OUTPUT}/\n`);
