---
title: Crop Signals
description: Calibrated satellite data, field primitives, weather and vegetation analytics delivered by API to build into your own products and models.
keywords:
  - Crop Signals
  - agricultural data API
  - field boundaries
  - vegetation time series
  - crop identification
  - STAC
  - weather data
  - embedded analytics
icon: material/satellite-variant
---

## 🛰️ Crop Signals

***Never miss a signal***

Crop Signals is EarthDaily's agricultural data layer for organizations that put our data or analytics inside something they own: a platform, a model, a pricing engine or a data product. You get calibrated imagery, field primitives, weather and vegetation analytics through APIs and STAC, without building or staffing an Earth observation pipeline of your own.

## 🎯 The problem it solves

Users of a farm management platform, a risk model or a trading model expect field intelligence. Delivering it in-house means ingesting imagery, masking cloud, calibrating sensors and keeping the feed running through the season, work that your customers never see. When that feed has a gap, the gap lands on your customers. Crop Signals takes the pipeline off your roadmap so your team can spend its time on the product it sells.

## 🗝️ Two ways to use it

<div class="grid cards fixed-2-col" markdown>

-   :material-database-cog:{ .lg .middle } __Build on the data__

    ---

    For data science and analytics teams that want primitives and usage rights, not an application. Access collections, mosaics, field boundaries, weather and vegetation indices, then build your own models on them.

-   :material-application-brackets:{ .lg .middle } __Embed a finished analytic__

    ---

    For platform product teams that want a calibrated analytic inside their own interface, under their own brand. Deliver vegetation time series and index maps to your users without exposing the pipeline behind them.

</div>

## 👥 Who it's for

- **Product and engineering teams** at digital agriculture software vendors and farm management platforms
- **Digital and data teams** at input manufacturers, cooperatives and equipment makers
- **Product and data teams** at weather-station networks and agricultural data providers
- **Digital product teams** at irrigation equipment makers with scheduling platforms
- **Analytics teams** at insurers, reinsurers, agricultural lenders and fintechs
- **Quantitative research teams** at commodity trading firms
- **Breeding and data science teams** at seed and genetics companies
- **Data partnership teams** at data redistributors and market data terminals

## 📦 What's included

<div class="grid cards fixed-2-col" markdown>

-   :material-map-search:{ .lg .middle } __Crop identification__

    ---

    In-season crop type classification at national scale, delivered as crop masks and field-level crop history.

    [:octicons-arrow-right-24: Crop identification](../cropid/index.md)

-   :material-vector-square:{ .lg .middle } __Field boundaries__

    ---

    Create fields automatically from a point, or draw them from a boundary selection layer.

    [:octicons-arrow-right-24: Field boundaries](../digital_ag/Field_boundaries.md)

-   :material-chart-timeline-variant:{ .lg .middle } __Field maps and time series__

    ---

    Vegetation indices and biophysical variables as maps and as time series from pixel to field.

    [:octicons-arrow-right-24: Field maps and time series](../digital_ag/Field_level_ts_map_weather.md)

-   :material-layers-outline:{ .lg .middle } __Crop layer access__

    ---

    Public and private crop mask layers through a STAC API.

    [:octicons-arrow-right-24: Crop layer access](../cropid/CropMask_Access_through_EDS_v11092025.md)

</div>

## 🛠️ Analytics in this product

| Layer | Analytic |
|-------|----------|
| Weather and climate | [Weather](../library/Weather.md) · [Regional Monitoring](../library/Regional_Monitoring.md) |
| Field primitives | [Automated field borders](../library/Automatic_Field_Borders.md) · [Crop id API](../library/FieldLevel_CropMask_API_v11092025.md) |
| Vegetation analytics | [Vegetation Time Series](../library/Vegetation_time_series.md) · [Field maps: principles](../library/Field%20Level%20Maps.md) · [Field maps: map types](../library/Map-types.md) |

All analytics are listed in the [API Reference](../library/Api_reference.md).

## 🗂️ Data collections

Crop Signals also gives access to the imagery the analytics are built on:

- [EarthDaily Constellation](../../data/edc-product-introduction.md)
- [AI Ready Mosaics](../../data/collections/ai-ready-mosaics.md)
- [Sentinel-2](../../data/collections/sentinel-2.md), [Landsat](../../data/collections/landsat.md) and [Venus](../../data/collections/venus.md)
- [EDA Cloud Masks](../../data/collections/cloudmasks.md)
- [Sentinel-1](../../data/collections/sentinel-1.md), a radar collection that complements optical imagery through persistent cloud cover

## 🗺️ Coverage

Collections, mosaics, weather and vegetation analytics are global wherever imagery exists. Automated field borders are available in the US, Brazil and France. Crop identification coverage is listed by country on the [crop identification](../cropid/index.md) pages.

## 📥 Delivery

Crop Signals is delivered through APIs and STAC, so it fits into your own ingestion and serving stack. Python users can start with the [earthdaily-agriculture package](../earthdaily-agriculture-client/index.md).

--8<-- "snippets/contact-footer.md"
