# ameer.ir

Personal site and blog. Astro, static output, deployed on Netlify.

## Run

```bash
pnpm install
pnpm dev       # http://localhost:4321
pnpm build     # writes dist/
pnpm preview
```

## Write a post

Add a Markdown file to `src/content/blog/`. The file name is the URL: `my-post.md` becomes `/blog/my-post`.

```md
---
title: Post title
description: One or two sentences, used in lists, RSS and link previews.
date: 2026-12-19
draft: false   # true hides it from the built site, shows it in dev
---

Text here.
```

Push to the repo and Netlify rebuilds.

## Change your details

- Name, role, email, pitch, social links, vCard: `src/data/profile.ts`
- Experience list on the home page: `work` in `src/pages/index.astro`
- Photo: `src/assets/ameer.jpg` (resized and converted to WebP at build)
- CV: `public/ameer-mousavi-cv.pdf`
- Colours and fonts: `src/styles/global.css`

## Deploy

`netlify.toml` sets the build (`pnpm build`, publish `dist`, Node 24). Connect the repo to the existing Netlify site for ameer.ir.
