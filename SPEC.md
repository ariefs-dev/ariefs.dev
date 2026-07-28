# Spec: ariefs.dev Personal Blog

## Objective
A personal blog at `ariefs.dev`. Single author (Arief). Goal: a fast, low-maintenance site
where posts are written as Markdown files, committed to git, and auto-deployed on push.
Success = you can write a `.md` file, push, and see it live at ariefs.dev within a minute,
with a working post list, free-form tags, and RSS.

Posts are not split into fixed categories — there's a single flat post list, tagged with
free-form keywords. (Originally scoped with a tech/lifestyle/music category split; dropped
in favor of tags-only after launch — see git history for the change.)

## Tech Stack
- **Framework:** Astro (static output, zero JS by default)
- **Content:** Markdown via Astro Content Collections (type-safe frontmatter)
- **Styling:** Plain CSS (Astro scoped `<style>`), no UI framework — keep it light
- **Package manager:** pnpm
- **Hosting:** Cloudflare Workers (static assets) — connected via the Workers & Pages git
  integration; `wrangler.jsonc` configures the assets directory and custom 404 handling
- **DNS:** Cloudflare (domain `ariefs.dev`, live and attached to the deployment)
- **CI/Deploy:** git integration (push to `main` → auto build/deploy)

## Commands
```
Install: pnpm install
Dev:     pnpm dev          # local dev server
Build:   pnpm build        # static output to dist/
Preview: pnpm preview      # preview production build locally
```

## Project Structure
```
src/
  content/
    posts/            → Markdown posts, one file per post (frontmatter: title, date, tags, description)
  content.config.ts    → Content collection schema (zod)
  layouts/             → BaseLayout, PostLayout
  pages/
    index.astro         → Home / all posts, most recent first
    posts/[slug].astro  → Individual post page
    404.astro           → Custom not-found page
    rss.xml.ts          → RSS feed
  components/           → PostCard, Footer
public/                  → static assets (favicon, images)
astro.config.mjs
wrangler.jsonc            → Cloudflare Workers static assets config (deploy dir, 404 handling)
```

## Code Style
Frontmatter for a post (`src/content/posts/my-first-post.md`):
```markdown
---
title: "Why I Switched My Home Studio Setup"
description: "A short summary shown in post lists and RSS."
date: 2026-07-28
tags: ["gear", "recording"]
draft: false
---

Post content in Markdown goes here.
```
- Filenames: kebab-case, matches the slug (`my-first-post.md` → `/posts/my-first-post`)
- Components: PascalCase `.astro` files, minimal props, no client-side JS unless needed
- No category field — free-form `tags` array is optional, defaults to empty

## Testing Strategy
- No unit test framework for content site — verification is:
  - `pnpm build` succeeds with zero errors/warnings
  - Content collection schema (zod) catches malformed frontmatter at build time
  - Manual check via `pnpm preview` before pushing: home, at least one post page, RSS feed loads
- Link checking (internal) can be added later if the post count grows

## Boundaries
- **Always do:** run `pnpm build` before pushing, validate frontmatter matches schema, keep pages static (no client JS unless a feature explicitly needs it)
- **Ask first:** adding any paid service (CMS, analytics, comments platform), changing the DNS/domain setup, adding new top-level nav sections/categories
- **Never do:** commit secrets/API tokens, hand-edit anything in Cloudflare dashboard that isn't reflected back in repo config where possible

## Success Criteria
- [x] `ariefs.dev` resolves to the deployment over HTTPS
- [x] Home page lists all posts, most recent first
- [x] Individual post pages render Markdown correctly (headings, code blocks, images)
- [x] Posts show free-form tags (no fixed category)
- [x] RSS feed at `/rss.xml` validates and includes all published (non-draft) posts
- [x] Pushing a new Markdown post file to `main` results in a live deploy with no manual steps
- [x] Basic SEO: page titles, meta description, Open Graph tags per post
- [x] Custom 404 page served for unmatched routes

## Design
- Minimal, neutral aesthetic: system font stack, generous whitespace, light theme only for launch
- Dark mode: deferred to a follow-up iteration (not in initial scope)

## Domain
- `ariefs.dev` is already an active zone in Cloudflare — custom domain will be attached to
  the Pages project via dashboard (Pages project → Custom domains → add `ariefs.dev`)

## Open Questions
- None blocking — starting from zero posts (2-3 sample posts, one per category, will be
  created during implementation to validate the layout/schema before you write real content)
