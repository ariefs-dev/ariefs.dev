// @ts-check
import { defineConfig } from 'astro/config';
import markdoc from '@astrojs/markdoc';
import react from '@astrojs/react';
import keystatic from '@keystatic/astro';

// Posts are Markdoc (.mdoc), the format Keystatic edits natively.
// Keystatic (the /keystatic editor) runs only during `astro dev`;
// production builds stay fully static.
const isDev = process.argv.includes('dev');

// https://astro.build/config
export default defineConfig({
	site: 'https://ariefs.dev',
	integrations: [markdoc({ typographer: true }), ...(isDev ? [react(), keystatic()] : [])],
	vite: {
		// pnpm's strict layout stops Vite from auto pre-bundling react-dom/client
		// (CommonJS), which leaves the Keystatic admin blank. Pre-bundle it explicitly.
		optimizeDeps: {
			include: ['react', 'react-dom', 'react-dom/client', 'react/jsx-runtime', 'react/jsx-dev-runtime'],
		},
	},
});
