// @ts-check

/**
 * A sidebar group listing the pages in one directory.
 * Pages are ordered by `sidebar.order` in their frontmatter; the overview comes first.
 * @param {string} label
 * @param {string} directory
 */
const group = (label, directory) => ({ label, items: [{ autogenerate: { directory } }] });

/**
 * The Starlight options, such as the sidebar and component overrides.
 */
export default {
	sidebar: [
		group('Pillars', 'pillars'),
		group('Documents', 'documents'),
		group('Practices', 'practices'),
	],
};
