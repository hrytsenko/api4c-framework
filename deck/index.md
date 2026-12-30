---
marp: true
theme: guide
lang: en
title: API4C Framework
description: A framework for governing APIs.
paginate: true
---

# API4C Framework

API4C is a framework for governing APIs. It follows three principles:

- **Contract first**: contracts are a primary outcome and a source of truth.
- **Everything as code**: code is a primary medium.
- **Shift left**: practices and tools move closer to developers.

The framework defines **pillars** that enable API governance, **documents** that record the decisions the pillars rely on, and **practices** that support the pillars with further tools.

---

# Pillars

For **developer productivity**, reduce friction for teams that design and integrate APIs:

- **Circulation**: discoverability of contracts through specifications.
- **Consistency**: replicability of decisions through guides.

For **customer satisfaction**, reduce disruption for customers when APIs change:

- **Continuity**: compatibility of changes through policies.
- **Conformance**: correctness of behaviors through tests.

---

<!-- _header: Pillars -->

# Quadrants

The pillars differ in whom they serve, **developers** or **customers**, and in what they govern, the **decisions** that APIs share or the **contract** of each API.

![w:900 Pillars as quadrants. For developers, consistency governs decisions and circulation governs contracts. For customers, continuity governs decisions and conformance governs contracts.](../src/assets/diagrams/pillars.svg)

---

<!-- _header: Pillars -->

# Circulation

> _A man with a watch knows what time it is. A man with two watches is never sure._ — Segal's law

Aim for the discoverability of contracts.

Mitigate **hidden contracts**, which stem from keeping contracts in code or in team repositories, and **split brain**, which stems from copying specifications across repositories and pipelines.

Act:

- Publish **specifications** to define contracts independently of code.
- Adopt **portals** to expose contracts to people, alongside the services and teams that own them.
- Adopt **registries** to serve immutable versions of specifications to machines from one authoritative place.

---

<!-- _header: Pillars -->

# Consistency

> _If there is a wrong way to do something, then someone will do it._ — Murphy's law

Aim for the replicability of decisions.

Mitigate **vanished decisions**, which stem from settling design questions in reviews and chats without recording the outcome, and **clogged reviews**, which stem from checking conventions by hand.

Act:

- Publish **guides** to systemize design decisions.
- Publish **rulesets** to encode the guides into automated checks.
- Adopt **linters** to check specifications against the rulesets locally and in pipelines.

---

<!-- _header: Pillars -->

# Continuity

> _Be conservative in what you do, be liberal in what you accept from others._ — Postel's law

Aim for the compatibility of changes.

Mitigate **rushed migrations**, which stem from leaving versioning, compatibility, and lifecycle undefined, and **silent breakages**, which stem from spot-checking compatibility by hand.

Act:

- Publish **policies** to define version formats, breaking changes, and lifecycle stages.
- Adopt **detectors** to check changes against the policies and produce changelogs.

---

<!-- _header: Pillars -->

# Conformance

> _With a sufficient number of users of an API, it does not matter what you promise in the contract: all observable behaviors of your system will be depended on by somebody._ — Hyrum's law

Aim for the correctness of behaviors.

Mitigate **behavioral regressions**, which stem from checking the compatibility of specifications but not the behavior of services, and **emergent contracts**, which stem from testing what specifications promise but not what services do beyond that.

Act:

- Publish **tests** to verify that services behave as specifications promise.
- Adopt **proxies** to flag requests and responses that specifications do not describe.
- Adopt **fuzzers** to uncover behaviors outside specifications with generated requests.

---

# Documents

Record the decisions that APIs share, so that designers apply them instead of deciding again, and consumers learn them once instead of for each API.

- **Guides** record the decisions on how APIs look, which **consistency** relies on.
- **Policies** define the expectations on how APIs change, which **continuity** relies on.

---

<!-- _header: Documents -->

# Guides

Collect design decisions, each with an identifier, a title, a severity, and a rationale, so that rulesets and reviews can refer to them.

- **Protocols** define how to organize API interactions: choose styles, model resources, or assign permissions.
- **Messages** define how to represent API payloads: assign names, choose formats, or structure errors.
- **Patterns** define how to perform recurring interactions: handle queries, execute tasks, or emit events.

---

<!-- _header: Documents -->

# Policies

Define expectations on API changes and their adoption, so developers know how they can evolve APIs and consumers know what to expect.

- **Versioning** defines how versions change: schemes, identifiers, and triggers.
- **Compatibility** defines how changes affect consumers: breaking and non-breaking.
- **Lifecycle** defines how stable contracts are: experimental, production, deprecation, and retirement.

---

# Practices

Support the pillars with further tools, so developers and consumers spend less effort on routine work.

- **Skills** check contracts and their changes where linters and detectors fall short, which supports **consistency** and **continuity**.
- **Emulators** let consumers start integrations and verify migrations early, which supports **continuity** and **conformance**.
- **Toolkits** absorb API changes behind stable interfaces, which supports **continuity** and **conformance**.

Emulators and toolkits expose only what contracts describe, so consumers rely less on behaviors outside them.

---

<!-- _header: Practices -->

# Skills

Detect deviations from guides and policies where linters and detectors fall short, at the expense of determinism and inference costs.

Support **consistency** by checking contracts against decisions that rulesets cannot encode, such as the clarity of names, and **continuity** by checking changes against expectations that detectors cannot recognize, such as a field that changes its unit while its schema stays the same.

Act:

1. Create or adopt **skills** that read the guides and policies from their authoritative place, so checks follow every update.
2. Move checks that code can express to **rulesets** for linters and detectors, and refocus skills on checks that need judgment.

---

<!-- _header: Practices -->

# Emulators

Let consumers explore and test integrations on demand instead of in shared test environments, at the expense of keeping emulators faithful to real behaviors.

Support **continuity** by letting consumers test against a new version before they switch to it, and **conformance** by reproducing only what contracts describe and varying what they leave open.

Act:

1. Generate stateless **mocks** from specifications, so consumers start integrating as soon as contracts are published.
2. Provide stateful **emulators**, verified with the same tests as implementations, so consumers test multi-step workflows, webhooks, and failure handling.

---

<!-- _header: Practices -->

# Toolkits

Absorb API changes behind stable interfaces and let consumers integrate in their own languages and platforms, at the expense of supporting each language and platform.

Support **continuity** by letting consumers take updates without changing their code, and **conformance** by exposing only what contracts describe.

Act:

1. Generate **SDKs** for applications and **CLIs** for agents and automations from specifications, and deliver them through package managers.
2. Handle protocol details inside toolkits, and release absorbed changes as minor or patch versions.

---

# Takeaways

- Rely on **contract first**, **everything as code**, and **shift left**: treat contracts, guides, and policies as the source of truth, keep them as code, and run checks close to developers.
- Aim for **developer productivity** and **customer satisfaction**: reduce friction for teams and disruption for customers.
- Be **agentic**: give agents guides and policies for context, and linters and detectors for feedback.
