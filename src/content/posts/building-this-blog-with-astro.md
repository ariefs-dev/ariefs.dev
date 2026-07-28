---
title: "Building This Blog With Astro"
description: "Notes on why I picked Astro and Cloudflare Pages for a simple Markdown-based blog."
date: 2026-07-15
tags: ["astro", "cloudflare", "static-sites", "web-development", "markdown"]
draft: false
---

This site is a static [Astro](https://astro.build) build: Markdown files in a content
collection, a couple of layouts, and no client-side JavaScript unless a page specifically
needs it. Deploys happen automatically — push to `main`, Cloudflare Pages builds it, done.

## Why Astro

- Content collections give me a typed schema for frontmatter, so a bad `category` value
  fails the build instead of silently breaking a page
- Ships zero JS by default — a blog doesn't need a JS framework running in the browser
- First-class Markdown support without extra plugins

## Why Cloudflare Pages

Mostly because the domain was already sitting in my Cloudflare account, and the git
integration means I never touch a deploy command directly — I just write a post and push.
