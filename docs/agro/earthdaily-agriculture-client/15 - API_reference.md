---
title: API reference
description: Auto-generated API reference for the public earthdaily-agriculture surface.
#icon: material/api
keywords:
  - api reference
  - extractors
  - WorkflowManager
  - BaseExtractor
---

# API reference

This page is generated from the source docstrings by
[`mkdocstrings`](https://mkdocstrings.github.io/) at build time — it always
reflects the installed package. For *when to use* each analytic and worked
examples, see the topical guides; these pages are the parameter/return contract.

The reference is split by analytic family to keep each page light. Each class
lists its public methods with their parameters and returns; source code and
private helpers are left out. The source is in the
[`earthdaily-agriculture` repository](https://github.com/earthdaily/earthdaily-agriculture).

## Sections

- **[Orchestration](15a%20-%20API_reference_orchestration.md)** — Workflow orchestration and the base class every extractor inherits from.
- **[Foundational extractors](15b%20-%20API_reference_foundational.md)** — Coverage, field-level maps, vegetation time series, weather, CropID, field borders and zoning.
- **[Benchmark and warning](15c%20-%20API_reference_benchmark_warning.md)** — Change index, in-season monitoring and difference processors.
- **[Crop development and stressors](15d%20-%20API_reference_crop_development.md)** — Disease risk, emergence, greenness, harvest, planted area and growing degree days.
- **[Sustainability and risk management](15e%20-%20API_reference_sustainability_risk.md)** — Bare soil detection, historical and in-season scores, and ZARC.
- **[Regional](15f%20-%20API_reference_regional.md)** — Regional time-series extraction.
- **[Entity and user management](15g%20-%20API_reference_entity_user_management.md)** — Entity, user and history management services.
