# Adding articles from the content factory

Articles arrive as Markdown or MDX files in `src/content/blog`.

1. Generate the article from `article-template.md` and leave `draft: true`.
2. Check every source, release status, licence claim and code sample. Take out customer names, internal details and secrets.
3. Keep confidential drafts out of this repository. It's public, so an unpublished file can still be read.
4. Open a pull request. After reading the article yourself, set `draft: false` and the real publication date.
5. When the checks pass, merge to `main`. That publishes it.
