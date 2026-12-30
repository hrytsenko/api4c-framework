---
title: Practices
description: The practices that support the pillars of API governance.
sidebar:
  label: Overview
  order: 0
---

The practices support the pillars, each with a class of tools beyond the ones the pillars rely on, so that developers and consumers spend less effort on routine work:

- **[Skills](../practices/skills/)** support the [consistency](../pillars/consistency/) and [continuity](../pillars/continuity/) pillars by checking specifications against [guides](../documents/guides/) and changes against [policies](../documents/policies/) where linters and detectors fall short, and by handing checks over to them once code can express those checks.
- **[Emulators](../practices/emulators/)** support the [continuity](../pillars/continuity/) and [conformance](../pillars/conformance/) pillars with mocks and emulators that consumers run on demand instead of shared test environments, so consumers verify migrations before they switch versions and rely only on what contracts describe.
- **[Toolkits](../practices/toolkits/)** support the [continuity](../pillars/continuity/) and [conformance](../pillars/conformance/) pillars with SDKs and CLIs that absorb API changes behind stable interfaces, so consumers update toolkits instead of their code, and that expose only what contracts describe.
