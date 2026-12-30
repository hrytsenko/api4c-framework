# API4C Framework

A framework for governing APIs.

Published at [API4C Framework](https://hrytsenko.github.io/api4c-framework/), with a [slide deck](https://hrytsenko.github.io/api4c-framework/deck/).

## Content

```text
src/content/docs/
  index.mdx        # home
  pillars/
    index.md       # pillars overview
    <pillar>.md    # pillar page
  documents/
    index.md       # documents overview
    <document>.md  # document page
  practices/
    index.md       # practices overview
    <practice>.md  # practice page
src/assets/diagrams/
  <page>.d2        # diagram specification
  <page>.svg       # diagram rendered from it
deck/
  index.md         # slides
```

- **Pillar:** An area of API governance that says what to govern and why.
- **Document:** Decisions that APIs share, recorded to maintain a pillar.
- **Practice:** Approaches that support one or more pillars in a particular way.

## Develop

```sh
npm install
npm run dev                 # run guide
npm run deck                # run deck
npm run diagrams            # render diagrams
npm run build               # build guide and deck
pre-commit install          # install hooks
pre-commit run --all-files  # run hooks
```
