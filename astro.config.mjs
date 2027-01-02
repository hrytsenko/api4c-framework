// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import options from './src/starlight.mjs';

const repo = 'https://github.com/hrytsenko/api4c-framework';

export default defineConfig({
	site: 'https://hrytsenko.github.io',
	base: '/api4c-framework',
	integrations: [
		starlight({
			title: "API4C Framework",
			description: "A framework for governing APIs.",
			social: [{ icon: 'github', label: 'GitHub', href: repo }],
			customCss: ['./src/styles/custom.css'],
			...options,
		}),
	],
});
