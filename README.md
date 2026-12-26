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

`npm test` opens every built page and fails on a broken internal link.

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

## Deploy

Push to `main`. `.github/workflows/pages.yml` checks, builds and publishes the site. Pages must be set to **GitHub Actions** under Settings > Pages > Source.

To move to another domain, change `site` in `astro.config.mjs` as well as the Pages custom domain setting.
