import { defineMarkdocConfig, nodes } from '@astrojs/markdoc/config';

export default defineMarkdocConfig({
	nodes: {
		// PostLayout already wraps the post in <article>; don't add a second one.
		document: { ...nodes.document, render: null },
	},
});
