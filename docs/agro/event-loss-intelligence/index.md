---
title: Event & Loss Intelligence
description: Independent, satellite-based evidence on crop loss, exposure and compliance for insurers, reinsurers, lenders and certifiers.
keywords:
  - Event & Loss Intelligence
  - crop insurance
  - claims
  - portfolio monitoring
  - parametric insurance
  - agricultural lending
  - environmental compliance
  - EUDR
icon: material/shield-check-outline
---

## ⛈️ Event & Loss Intelligence

***Did something happen, how bad, and where?***

Event & Loss Intelligence is for institutions that carry financial exposure on someone else's crop: insurers, reinsurers, agricultural lenders and fintechs, certification bodies, and the sustainability teams of food and energy companies. They never farm the crop, but they lose money when it fails. Event & Loss Intelligence gives them an independent, satellite-based number they can defend to a policyholder, a regulator, an auditor or a court.

## 🎯 The problem it solves

Today the number attached to a policy, a loan or a compliance attestation usually comes from a field visit or from someone's declaration. Field visits are slow and costly at portfolio scale, especially in the weeks when every policyholder in a region is claiming at once, and slow settlement costs renewals. Event & Loss Intelligence monitors the whole book from orbit, detects and quantifies events field by field, and produces evidence that holds up to challenge.

## 🗝️ How customers use it

Event & Loss Intelligence follows the contract cycle and the events that hit it rather than the crop calendar.

| When | What you are doing |
|------|--------------------|
| On event | Detecting an event and quantifying the loss per policy or per loan |
| In season | Sizing exposure across the portfolio and running published triggers |
| Index design | Designing and backtesting a parametric index before the season |
| Before binding | Assessing risk at portfolio or cedant level |
| Reporting cycle | Filing compliance evidence and verifying land use and farming practice |

## 👥 Who it's for

- **Claims, underwriting and actuarial teams** at primary crop insurers
- **Treaty and catastrophe underwriters** at reinsurers
- **Pricing actuaries and parametric operations teams** at parametric insurers and managing general agents
- **Programme directors and research teams** at public-sector and programme insurers
- **Credit risk teams** at agricultural lenders, banks and ag fintechs
- **Compliance and operations teams** at certification and inspection bodies
- **Supply-chain sustainability and compliance teams** at food and energy companies

## 📦 What's included

<div class="grid cards fixed-2-col" markdown>

-   :material-radar:{ .lg .middle } __In-season risk monitoring__

    ---

    Track crop stress, delayed sowing and weather events across the book throughout the season.

    [:octicons-arrow-right-24: In-season risk monitoring](../portfolio/In-Season%20Monitoring.md)

-   :material-file-document-check-outline:{ .lg .middle } __Environmental compliance__

    ---

    Check whether a field, farm or policy complies with environmental and national regulations.

    [:octicons-arrow-right-24: Environmental compliance](../portfolio/Compliance%20Check.md)

-   :material-history:{ .lg .middle } __Historical assessment__

    ---

    Historical performance analytics for each grower, for objective risk evaluation.

    [:octicons-arrow-right-24: Historical assessment](../portfolio/Historical_Assessment_API.md)

-   :material-clipboard-check-outline:{ .lg .middle } __Smart underwriting__

    ---

    Verify declared crops, areas and history before a policy is written.

    [:octicons-arrow-right-24: Smart underwriting](../portfolio/Smart%20underwriting.md)

-   :material-weather-pouring:{ .lg .middle } __Parametric insurance API__

    ---

    Imagery and weather indexes for designing, backtesting and running parametric triggers, with an interactive API reference.

    [:octicons-arrow-right-24: Parametric insurance API](../parametric/Swagger.md)

</div>

## 🛠️ Analytics in this product

| Layer | Analytic |
|-------|----------|
| Loss and exposure | [In-season monitoring](../library/inseason_monitoring.md) |
| Risk scoring | [Historical Potential Score](../library/Historical_Potential_Score.md) · [In-season Potential Score](../library/In-season_Potential_Score.md) |
| Field attribution | [Automated field borders](../library/Automatic_Field_Borders.md) |
| Planting and pre-bind checks | [Planting validation (ZARC)](../library/ZARC.md) · [Emergence](../library/Emergence.md) · [Emergence delay](../library/Emergence_Delay.md) · [Planted area](../library/Planted_Area.md) |
| Compliance | [Compliance report](../library/CRA.md) · [Environmental layers](../library/CRA_Layers.md) · [Baresoil](../library/baresoil.md) |

All analytics are listed in the [API Reference](../library/Api_reference.md). Compliance work can also use the [biomass, tree height and cover](../../data/collections/biomass.md) collection.

## 🗺️ Coverage

Parametric index layers are global. Loss, exposure and risk scoring work across multiple regions. Planting validation (ZARC) and the environmental compliance report cover Brazil. Per-policy attribution relies on automated field borders, available in the US, Brazil and France.

## 📥 Delivery

Event & Loss Intelligence is delivered through APIs and the [EarthDaily App](../app/en-us/06.%20Compliance%20Analysis.md). For EarthDaily's wider insurance offer, see [Insurance](../../insurance/index.md).

--8<-- "snippets/contact-footer.md"
