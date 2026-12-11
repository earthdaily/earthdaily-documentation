---
title: Production Intelligence
description: Independent crop production, area and yield estimates from country to catchment, for buyers, processors and traders of agricultural commodities.
keywords:
  - Production Intelligence
  - crop production forecast
  - yield forecast
  - planted area
  - crop supply monitoring
  - commodity trading
  - grain origination
  - regional monitoring
icon: material/chart-line
---

## 📈 Production Intelligence

***What is planted and what will come out?***

Production Intelligence answers one question for everyone who buys, prices or takes delivery of the crop: how much crop will there be, and when? It gives independent area, yield and production estimates at three scales. A trading desk looks at a country it will never visit, an origination team at the draw area it competes for, and a plant manager at the acres already under contract. The same estimation engine serves all three.

## 🎯 The problem it solves

Positions, sourcing plans, origination targets and capacity investments are committed before the crop is known. Official statistics arrive weeks or months after that commitment window, are revised during the season, and in some producing regions are unreliable. Production Intelligence tracks area and crop condition from satellite data through the season. Much of the value lies in the gap between an independent estimate and the official number, and in how early that gap shows.

## 🗝️ How customers use it through the season

| When | What you are doing |
|------|--------------------|
| Before the season | Setting sourcing plans and budgets across origins |
| Planting and early season | Tracking planted area against the official statistic |
| In season | Narrowing from country to catchment; setting origination targets and basis |
| Before harvest | Turning the estimate into a volume forecast for contracted acres |

## 👥 Who it's for

- **Research, analyst and quantitative teams** at commodity trading firms
- **Sourcing and market intelligence teams** at global processors and refiners
- **Ingredient sourcing and category procurement teams** at branded food and ingredient manufacturers
- **Origination, merchandising and collection-network teams** at grain cooperatives and elevators
- **Merchandisers and origination leads** at independent grain merchandisers
- **Plant procurement and operations teams** at maltsters, millers and first-stage processors

## 📦 What's included

<div class="grid cards fixed-2-col" markdown>

-   :material-monitor-dashboard:{ .lg .middle } __Web app and API__

    ---

    Monitor crops of interest anywhere in the world and build your own yield forecasts and production alerts.

    [:octicons-arrow-right-24: Web app and API](../commodities_intelligence/delivery_method_web.md)

-   :material-video-outline:{ .lg .middle } __Videos and reports__

    ---

    Weekly analyst videos and reports on global crop production and the vegetation and weather behind it.

    [:octicons-arrow-right-24: Videos and reports](../commodities_intelligence/delivery_method_reports_videos.md)

-   :material-sprout:{ .lg .middle } __Yield__

    ---

    How EarthDaily builds yield estimates from vegetation, weather and historical analogs.

    [:octicons-arrow-right-24: Yield](../commodities_intelligence/yield.md)

-   :material-database-search:{ .lg .middle } __Regional monitoring data catalog__

    ---

    Weather models, vegetation indices and crop layers available for regional monitoring.

    [:octicons-arrow-right-24: Data catalog](../commodities_intelligence/regional_monitoring_data_catalogue.md)

-   :material-scale-balance:{ .lg .middle } __Field and territory benchmark__

    ---

    Compare field productivity year over year and against the surrounding region.

    [:octicons-arrow-right-24: Benchmark](../digital_ag/Field_benchmark.md)

-   :material-trophy-outline:{ .lg .middle } __Case studies__

    ---

    Seasons where satellite monitoring flagged production problems before the market adjusted.

    [:octicons-arrow-right-24: Case studies](../commodities_intelligence/case_studies.md)

</div>

## 🛠️ Analytics in this product

| Layer | Analytic |
|-------|----------|
| Regional estimation | [Regional Monitoring](../library/Regional_Monitoring.md) |
| Crop identification and area | [Crop id API](../library/FieldLevel_CropMask_API_v11092025.md) · [Planted area](../library/Planted_Area.md) |
| In-season signal | [Change Index](../library/Change_Index.md) · [In-season monitoring](../library/inseason_monitoring.md) · [Historical Potential Score](../library/Historical_Potential_Score.md) · [In-season Potential Score](../library/In-season_Potential_Score.md) |
| Harvest | [Harvest detection](../library/Harvest_Detection.md) |
| Foundational | [Automated field borders](../library/Automatic_Field_Borders.md) · [Weather](../library/Weather.md) |

All analytics are listed in the [API Reference](../library/Api_reference.md). In the US, estimates can also draw on the [Cropland Data Layer](../../data/collections/cropland-data-layer.md).

## 🗺️ Coverage

Regional estimation is global. Field-level work, such as catchment and contracted-acre forecasts, depends on crop identification and field borders, which are available in a limited set of countries; see [crop identification](../cropid/index.md) for the current list.

## 📥 Delivery

Production Intelligence is delivered through a web app and APIs, often with EarthDaily crop analysts alongside: weekly videos, reports and one-to-one calls.

--8<-- "snippets/contact-footer.md"
