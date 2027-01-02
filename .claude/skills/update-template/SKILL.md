---
name: update-template
description: Update this project to the latest version of the template it is made from, including the changes to project-owned files that Copier leaves out. Use when asked to update the template, or to bring the project up to date with it.
---

# Update the template

The project is made from a Copier template. `copier update --skip-answered` merges the template's changes into the files that the template owns, and leaves alone the files that the project owns. That keeps the project's work safe, but it also means that improvements to those files never arrive, and that files which the template moved or dropped can stay behind. Run the update, or pick up from there if it has already run, and then bring over what it left out.

What matters is what changed in the template between the version that the project was on and the one it is on now, not how the project differs from the template. Most of those differences are deliberate: the project rewrote a part, or removed one that it does not need, and an update should not bring it back. `.copier-answers.yml` records the source and the version of the template, its history in Git has the previous version, and `copier.yml` in the template lists the files that the project owns.

Read each change for its intent, and give the project what the change was meant to give it, in the project's own words and structure. Instructions for people and agents usually carry over, and so do the settings that they rely on. Sample pages, diagrams, and slides do not, since the project has its own content. The look of the guide and the deck is the project's choice, so suggest such changes rather than apply them. When a change does not fit, or you cannot tell whether it does, leave the project as it is and say so.

The update is done when the project builds and its pre-commit hooks pass. Leave the changes uncommitted, and report what you brought over, what you left out and why, and what you suggest, so that the user can review the update as a whole.
