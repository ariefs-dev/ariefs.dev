# Implementation Plan: ariefs.dev Personal Blog

## Overview
Build a static Astro blog with Markdown content collections (tech / lifestyle / music
categories), deployed to Cloudflare Pages and served at `ariefs.dev`. The plan proves the
deploy pipeline early (highest risk item — DNS/Cloudflare wiring), then builds the content
model, then the site structure, then feed/SEO, then final domain + polish.

## Architecture Decisions
- **Astro static output** (no SSR adapter needed) — content is fully static, so plain
  Cloudflare Pages static hosting is sufficient; no Cloudflare Workers/Functions required.
- **Content Collections with zod schema** — catches malformed frontmatter (bad category,
  missing date) at build time instead of silently rendering broken pages.
- **One collection (`posts`) with a `category` enum field**, not three separate
  collections — category pages are just filtered queries over one collection. Simpler to
  extend if a 4th category is added later.
- **Cloudflare Pages git integration** (not manual `wrangler pages deploy`) — push to
  `main` triggers build+deploy automatically, matching the "push and it's live" success
  criterion with no manual steps.
- **Deploy pipeline built and verified in Phase 1**, before any real content — if
  Cloudflare Pages / custom domain wiring has friction, we find out immediately rather
  than after building out the whole site.

## Task List

### Phase 1: Foundation — scaffold + deploy pipeline
- [ ] Task 1: Scaffold Astro project
- [ ] Task 2: Push to git remote and connect Cloudflare Pages

### Checkpoint: Foundation
- [ ] `pnpm build` succeeds locally
- [ ] Site is live at the auto-generated `*.pages.dev` URL
- [ ] Review with human before proceeding

### Phase 2: Content model
- [ ] Task 3: Define post content collection schema
- [ ] Task 4: Build BaseLayout, PostLayout, and post page route
- [ ] Task 5: Add 3 sample posts (one per category)

### Checkpoint: Content model
- [ ] `pnpm build` succeeds with sample posts
- [ ] Each sample post renders correctly in `pnpm preview`
- [ ] Malformed frontmatter (e.g. bad category) fails the build — schema validation confirmed

### Phase 3: Site structure
- [ ] Task 6: Home page (recent posts across all categories)
- [ ] Task 7: Nav + Footer components and category index pages (tech/lifestyle/music)

### Checkpoint: Site structure
- [ ] Full nav works: home → category → post → back
- [ ] Each category page shows only posts in that category

### Phase 4: Feed & SEO
- [ ] Task 8: RSS feed at `/rss.xml`
- [ ] Task 9: SEO meta tags (title, description, Open Graph) via BaseLayout

### Checkpoint: Feed & SEO
- [ ] RSS feed validates and lists only non-draft posts
- [ ] View-source on a post page shows correct `<title>`, meta description, OG tags

### Phase 5: Domain & polish
- [ ] Task 10: Attach custom domain `ariefs.dev` in Cloudflare Pages
- [ ] Task 11: Favicon, 404 page, responsive/visual pass

### Checkpoint: Complete
- [ ] `https://ariefs.dev` resolves to the deployed site
- [ ] All success criteria in `SPEC.md` are met
- [ ] Ready for human review

## Risks and Mitigations
| Risk | Impact | Mitigation |
|------|--------|------------|
| Cloudflare Pages ↔ custom domain wiring has unexpected friction (SSL provisioning delay, nameserver mismatch) | Medium | Verified early via Phase 1 checkpoint on the `*.pages.dev` URL before content work begins; domain attach isolated to a single late task (10) so it doesn't block content progress |
| Content collection schema too rigid once real posts are written | Low | zod schema kept minimal (title, description, date, category, tags, draft); easy to extend fields later without breaking existing posts |
| No git remote exists yet for this repo | Medium | Task 2 explicitly includes creating the repo/remote — will confirm with user which git host (GitHub assumed, used by Cloudflare Pages git integration) before pushing |

## Open Questions
- Confirm git host for the repo (assuming GitHub, since Cloudflare Pages' git integration
  supports GitHub and GitLab) — will ask before Task 2.
