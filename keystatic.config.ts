import { config, fields, collection } from '@keystatic/core';

export default config({
	storage: { kind: 'local' },
	ui: {
		brand: { name: 'ariefs.dev' },
	},
	collections: {
		posts: collection({
			label: 'Posts',
			slugField: 'title',
			path: 'src/content/posts/*',
			format: { contentField: 'content' },
			entryLayout: 'content',
			columns: ['title', 'date'],
			schema: {
				title: fields.slug({ name: { label: 'Title' } }),
				description: fields.text({ label: 'Description', multiline: true, validation: { isRequired: true } }),
				date: fields.date({ label: 'Date', defaultValue: { kind: 'today' }, validation: { isRequired: true } }),
				image: fields.image({
					label: 'Hero image',
					directory: 'public/images',
					publicPath: '/images/',
				}),
				tags: fields.array(fields.text({ label: 'Tag' }), {
					label: 'Tags',
					itemLabel: (props) => props.value,
				}),
				draft: fields.checkbox({ label: 'Draft', defaultValue: false }),
				content: fields.markdoc({ label: 'Content', extension: 'md' }),
			},
		}),
	},
});
