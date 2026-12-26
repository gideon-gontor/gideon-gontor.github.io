# gideon-gontor.github.io

My personal site: https://gideon-gontor.github.io. It's built with [Astro](https://astro.build) and hosted on GitHub Pages.

## Run it locally

You need Node.js 22.12 or later.

```bash
npm ci
npm run dev
```

Before pushing, run the same checks as the workflow:

```bash
npm run check
npm run build
npm test
```

`npm test` opens every built page and fails on a broken internal link, a missing or duplicate title or description, invalid structured data, or an outside link that doesn't open in a new tab.

## Write an article

Copy `content-factory/article-template.md` into `src/content/blog/`. The filename becomes the URL. Posts with `draft: true` or a future date aren't built, but the file is still public in this repository, so keep anything confidential out of it.

A future-dated post appears the first time the site is built after that date. Nothing rebuilds it on a schedule.

## Change the look

The theme is called Studio Grey, after the backdrop in my photo. It lives in `src/theme/`:

- `tokens.css`: colours and fonts for the light and dark themes
- `base.css`: headings, links, spacing
- `layout.css`: header, footer and the home page banner
- `lists.css`: article, topic and project lists
- `prose.css`: article pages

Name, description and social links are in `src/site.ts`.

## Search and sharing

Each page gets its title, description, canonical link and share tags from `src/components/Seo.astro`. `src/lib/structured-data.ts` holds the schema.org data. The front matter `title` and `description` are what Google and LinkedIn show, so keep the title under about 60 characters and the description between 50 and 160. Add `updated: YYYY-MM-DD` when you revise an article; the sitemap picks it up.

`public/share.png` (1200 x 630) is the picture shown when someone shares a link.

Links to other sites open in a new tab. In articles that happens by itself; in `.astro` pages use the `ExternalLink` component.

## Deploy

Push to `main`. `.github/workflows/pages.yml` checks, builds and publishes the site. Pages must be set to **GitHub Actions** under Settings > Pages > Source.

To move to another domain, change `site` in `astro.config.mjs` as well as the Pages custom domain setting.
