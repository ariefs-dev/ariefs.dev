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
	vite: {
		// pnpm's strict layout stops Vite from auto pre-bundling react-dom/client
		// (CommonJS), which leaves the Keystatic admin blank. Pre-bundle it explicitly.
		optimizeDeps: {
			include: ['react', 'react-dom', 'react-dom/client', 'react/jsx-runtime', 'react/jsx-dev-runtime'],
		},
	},
});
