# Agent instructions

See [README.md](README.md) for the layout of the content and how to build the guide and the deck.

## Vision

The framework is for senior engineers and above who build API governance in their organizations. It is a starting point, not a complete reference: it skips basics its readers know, and picks one option where the industry offers several. It includes only approaches and tools that major companies adopt and document.

## Layout

The guide is split into pillars, documents, and practices, one page for each. Each of the three groups has an overview page, which links to the other pages of the group. The home page gives the overview of the framework and links to the three overview pages. The sidebar lists the pages in the same order as the home page and the overview pages. Within a group, set the order with `sidebar.order` in the frontmatter.

A page can have one diagram, which illustrates what the page says and is named after the page, or after the group for an overview page. A diagram is a D2 specification and the SVG rendered from it: change the specification, render the SVG with `npm run build`, and commit both. Rename or remove them together.

## Content

A pillar page stays conceptual: it names classes of tools but no formats, products, or vendors, and gives no references. It opens with a law that motivates the pillar, then says what the pillar aims for and what it relies on, linking its documents there and nowhere else. It then lists at least two concerns, followed by the actions that address them in the same order. Each action addresses exactly one concern; a concern may have several actions. A concern is one sentence that says what teams do or miss, how this plays out, and what it costs: delays for teams in the developer productivity pillars, disruption for customers in the customer satisfaction pillars. It keeps the reasoning that makes its actions necessary, and does not restate its name as its cause or cost. An action names one kind of document or one class of tools and the result it achieves, documents first. Fold a sentence that names neither into the action it qualifies.

A document page has two sections: intent and content. The intent says what the document defines and links the pillar that relies on it. The content treats the document as one whole with parts: guidance that applies to all parts, if any, then each part with its guidance followed by examples that highlight its key aspects.

A practice is named after the artifacts it introduces. A practice page has three sections: intent, approach, and examples. The intent says what to achieve and why, names its cost, then says how the practice supports each of its pillars, linking each. The approach lists steps in the order teams take them; each step achieves a result on its own, so teams can stop after any step.

## Deck

The deck presents the guide, which people then read on their own. It opens with the framework, continues with the pillars, documents, and practices, each as an overview slide followed by one slide per page in the order of the guide, and closes with takeaways.

A slide is not a copy of a page but serves the presentation: it can reword, summarize, and reorder the content, but it cannot contradict or extend it. When a slide needs something that the guide does not say, the guide changes first, and when the guide changes, the slides that depend on it change too. A slide shows diagrams from the guide, never its own.

## Checks

CI checks the spelling with Vale, the web links with lychee, and each SVG against its specification. When Vale flags a word that is spelled right, such as a name or a term, add it to `.vale/styles/config/vocabularies/default/accept.txt`, one per line, rather than change the text. When lychee rejects a link that works in a browser, such as one to a site that blocks CI, add a narrow pattern for it to `.lycheeignore`, one regular expression per line, rather than change `lychee.toml`.

## Template

The project is made from a Copier template, and updates from the template change the files it owns. The project owns its content, styles, favicon, the Starlight options in `src/starlight.mjs`, the Vale vocabulary, the editor settings, `README.md`, `AGENTS.md`, and `LICENSE`. The template owns the rest, such as the workflows, `astro.config.mjs`, and `package.json`: leave them as they are, since local changes conflict with the updates. Put the sidebar and other Starlight options in `src/starlight.mjs`.
