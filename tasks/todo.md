# Task List: ariefs.dev Personal Blog

## Phase 1: Foundation

- [ ] Task 1: Scaffold Astro project
  - Acceptance:
    - `pnpm create astro@latest` (or manual scaffold) produces a working minimal Astro project
    - `pnpm dev` serves a placeholder page locally
    - `pnpm build` succeeds with zero errors
  - Verify: `pnpm build` exits 0; `pnpm dev` loads in browser
  - Dependencies: None
  - Files: `package.json`, `astro.config.mjs`, `tsconfig.json`, `src/pages/index.astro`
  - Estimated scope: S

- [ ] Task 2: Push to git remote and connect Cloudflare Pages
  - Acceptance:
    - Repo pushed to a git remote (GitHub, to be confirmed with user)
    - Cloudflare Pages project created and connected to the repo
    - Build command/output dir configured (`pnpm build` / `dist`)
    - Site live at auto-generated `*.pages.dev` URL
  - Verify: visiting the `*.pages.dev` URL shows the placeholder page from Task 1
  - Dependencies: Task 1
  - Files: none (Cloudflare dashboard config), possibly `.gitignore`
  - Estimated scope: S

### Checkpoint: Foundation
- [ ] `pnpm build` succeeds locally
- [ ] Site is live at the `*.pages.dev` URL
- [ ] Human review before proceeding to Phase 2

## Phase 2: Content model

- [ ] Task 3: Define post content collection schema
  - Acceptance:
    - `src/content/config.ts` defines a `posts` collection with zod schema:
      `title, description, date, category (enum: tech|lifestyle|music), tags (optional array), draft (default false)`
    - Invalid frontmatter fails `pnpm build` with a clear error
  - Verify: intentionally add a post with an invalid category, confirm build fails; remove it
  - Dependencies: Task 1
  - Files: `src/content/config.ts`
  - Estimated scope: XS

- [ ] Task 4: Build BaseLayout, PostLayout, and post page route
  - Acceptance:
    - `src/layouts/BaseLayout.astro` provides shared `<head>`, nav slot, footer slot
    - `src/layouts/PostLayout.astro` renders title, date, category, tags, and post body
    - `src/pages/posts/[slug].astro` generates one page per post via `getStaticPaths`
  - Verify: `pnpm build` succeeds; a test post (from Task 5) renders at `/posts/<slug>`
  - Dependencies: Task 3
  - Files: `src/layouts/BaseLayout.astro`, `src/layouts/PostLayout.astro`, `src/pages/posts/[slug].astro`
  - Estimated scope: M

- [ ] Task 5: Add 3 sample posts (one per category)
  - Acceptance:
    - One Markdown post each for tech, lifestyle, music categories
    - Each includes full frontmatter matching the schema and a few paragraphs of body content
  - Verify: `pnpm preview`, manually open each of the 3 post URLs, confirm correct rendering
  - Dependencies: Task 4
  - Files: `src/content/posts/*.md` (3 files)
  - Estimated scope: S

### Checkpoint: Content model
- [ ] `pnpm build` succeeds with sample posts
- [ ] Each sample post renders correctly in `pnpm preview`
- [ ] Schema validation confirmed (bad frontmatter fails build)

## Phase 3: Site structure

- [ ] Task 6: Home page (recent posts across all categories)
  - Acceptance:
    - `src/pages/index.astro` lists all published (non-draft) posts, most recent first
    - Uses a `PostCard` component showing title, date, category, description
  - Verify: `pnpm preview`, confirm home page lists all 3 sample posts in date order
  - Dependencies: Task 5
  - Files: `src/pages/index.astro`, `src/components/PostCard.astro`
  - Estimated scope: S

- [ ] Task 7: Nav + Footer components and category index pages
  - Acceptance:
    - `Nav` component links to Home, Tech, Lifestyle, Music
    - `Footer` component with basic info (name/year)
    - `src/pages/tech/index.astro`, `lifestyle/index.astro`, `music/index.astro` each list
      only posts in that category, reusing `PostCard`
  - Verify: `pnpm preview`, click through nav to each category, confirm correct filtering
  - Dependencies: Task 6
  - Files: `src/components/Nav.astro`, `src/components/Footer.astro`,
    `src/pages/tech/index.astro`, `src/pages/lifestyle/index.astro`, `src/pages/music/index.astro`
  - Estimated scope: M

### Checkpoint: Site structure
- [ ] Full nav works: home → category → post → back
- [ ] Each category page shows only posts in that category

## Phase 4: Feed & SEO

- [ ] Task 8: RSS feed at `/rss.xml`
  - Acceptance:
    - Uses `@astrojs/rss` to generate a feed from all non-draft posts
    - Feed includes title, description, pubDate, link per item
  - Verify: `pnpm build`, open `dist/rss.xml`, validate structure (well-formed XML, correct item count)
  - Dependencies: Task 5
  - Files: `src/pages/rss.xml.ts`, `package.json` (add `@astrojs/rss` dependency)
  - Estimated scope: XS

- [ ] Task 9: SEO meta tags (title, description, Open Graph) via BaseLayout
  - Acceptance:
    - `BaseLayout` accepts `title`/`description`/`image` props and renders
      `<title>`, `<meta name="description">`, `og:title`, `og:description`, `og:type`
    - Post pages pass their own title/description; other pages pass sensible defaults
  - Verify: `pnpm build`, view-source on home page and one post page, confirm tags present and correct
  - Dependencies: Task 4
  - Files: `src/layouts/BaseLayout.astro`, `src/layouts/PostLayout.astro`
  - Estimated scope: S

### Checkpoint: Feed & SEO
- [ ] RSS feed validates and lists only non-draft posts
- [ ] Meta tags confirmed correct via view-source

## Phase 5: Domain & polish

- [ ] Task 10: Attach custom domain `ariefs.dev` in Cloudflare Pages
  - Acceptance:
    - Cloudflare Pages project → Custom domains → `ariefs.dev` added
    - SSL/TLS provisioned (Cloudflare-managed)
    - `https://ariefs.dev` resolves to the deployed site
  - Verify: visit `https://ariefs.dev` directly, confirm it loads the site over HTTPS
  - Dependencies: Task 2
  - Files: none (Cloudflare dashboard config)
  - Estimated scope: XS

- [ ] Task 11: Favicon, 404 page, responsive/visual pass
  - Acceptance:
    - Favicon present in `public/` and linked in `BaseLayout`
    - `src/pages/404.astro` exists with a friendly message and link home
    - Site checked at mobile width (basic responsive check, no horizontal scroll/overlap)
  - Verify: manual check in browser devtools at 375px and 1440px widths; visit a bad URL, confirm 404 page
  - Dependencies: Task 7
  - Files: `public/favicon.svg` (or `.ico`), `src/pages/404.astro`, layout/CSS tweaks as needed
  - Estimated scope: S

### Checkpoint: Complete
- [ ] `https://ariefs.dev` resolves to the deployed site
- [ ] All success criteria in `SPEC.md` are met
- [ ] Ready for human review
