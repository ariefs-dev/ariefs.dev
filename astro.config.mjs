// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import keystatic from '@keystatic/astro';

// Keystatic (the /keystatic editor) runs only during `astro dev`.
// Production builds stay fully static, so Cloudflare deploys don't change.
const isDev = process.argv.includes('dev');

// https://astro.build/config
export default defineConfig({
	site: 'https://ariefs.dev',
	integrations: isDev ? [react(), keystatic()] : [],
});
