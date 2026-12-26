---
title: "Putting a static blog on Azure"
description: "Markdown in, HTML out, and no server to look after. How the build, the deployment token and your email records fit together."
published: 2026-12-26
topic: "Azure"
tags: ["Azure Static Web Apps", "GitHub", "CI/CD"]
minutes: 1
featured: true
draft: false
---
A blog doesn't need a database. You write posts in Markdown, a build turns them into HTML, CSS and JavaScript, and a host serves the files. There's no application server to patch.

## Build it, then upload it

Install the exact dependency versions from your lockfile and run the build. For an Astro site that's two commands:

```bash
npm ci
npm run build
```

You get a `dist/` folder. A GitHub Actions workflow can upload that folder to Azure Static Web Apps with Azure's own build step turned off, so the files you tested are the files that go live.

## Look after the deployment token

Anyone with the token can publish to your site. Keep it in a GitHub Actions secret, and never in the repository, a generated page or browser JavaScript.

Pull requests should build without it. Only a workflow running on the main branch needs to deploy.

## Leave your email records alone

You can add a custom domain for the website without moving your mailbox. The two use different DNS records. Add the ones Azure asks for, and keep your existing MX and email authentication records (SPF, DKIM and DMARC) exactly as they are.

## Further reading

- [Azure Static Web Apps build configuration](https://learn.microsoft.com/en-us/azure/static-web-apps/build-configuration)
- [Astro documentation](https://docs.astro.build/)
