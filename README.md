# API4C Framework

A framework for governing APIs.

Published at [API4C Framework](https://hrytsenko.github.io/api4c-framework/), with a [slide deck](https://hrytsenko.github.io/api4c-framework/deck/).

## Content

The guide is built with [Astro](https://astro.build/) and [Starlight](https://starlight.astro.build/), the deck with [Marp](https://marp.app/), and the diagrams with [D2](https://d2lang.com/).

```text
src/content/docs/      # pages
  index.mdx            # home
  pillars/
    index.md           # pillars overview
    <pillar>.md
  documents/
    index.md           # documents overview
    <document>.md
  practices/
    index.md           # practices overview
    <practice>.md
src/starlight.mjs      # sidebar
src/assets/diagrams/   # diagrams
  <page>.d2
  <page>.svg
deck/                  # slides
  index.md
```

- **Pillar:** An area of API governance that says what to govern and why.
- **Document:** Decisions that APIs share, recorded to maintain a pillar.
- **Practice:** Approaches that support one or more pillars in a particular way.

## Develop

Set up the project once:

```sh
npm install
pre-commit install
```

Then use these commands to work on the guide and the deck:

```sh
npm run build               # render diagrams and build site
npm run guide               # serve guide
npm run deck                # serve deck
pre-commit run --all-files  # run hooks
```

## Update

The project is made from the [GitHub Guide Template](https://github.com/hrytsenko/github-guide-template) with [Copier](https://copier.readthedocs.io/).
To get the latest version of the template, start from a clean working tree:

```sh
copier check-update            # check for new version
copier update --skip-answered  # merge template changes
npm install
npm run build
```

Resolve conflicts, if any, before `npm install`, and commit after `npm run build`.

Copier leaves the files that the project owns alone.
To also get the template's improvements to them, ask an agent to use the `update-template` skill, either instead of these commands or after them, before you commit.
