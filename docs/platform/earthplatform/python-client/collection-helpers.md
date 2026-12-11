---
title: Collection Helpers
description: Search Sentinel-1 and Sentinel-2 imagery and build cloud-masked datacubes in one call with the earthdaily Python client collection helpers
keywords:
  - Sentinel-2
  - Sentinel-1
  - collection helpers
  - band combinations
  - cloud masking
  - datacube
---

# Collection Helpers

The `earthdaily.platform.helpers.collections` module has helpers for Sentinel-1 and Sentinel-2. They preset the collection and common band combinations, so you can search and build a [datacube](datacube.md) in one call. Install the `platform` and `datacube` extras: `pip install "earthdaily[platform,datacube]"`.

## Sentinel-2

`Sentinel2CollectionHelper` works on the `sentinel-2-c1-l2a` collection. By default, `create_datacube()` also masks clouds with the scene classification band (`scl`), removing cloud shadows, clouds and cirrus.

```python
from earthdaily.platform.helpers.collections import Sentinel2CollectionHelper

s2 = Sentinel2CollectionHelper.create_vegetation(client)

datacube = s2.create_datacube(
    bbox=[-122.5, 37.7, -122.3, 37.9],
    datetime="2024-07-01/2024-07-31",
    cloud_cover_max=20,
)
with_ndvi = s2.calculate_ndvi(datacube)
```

| Preset | Bands |
|--------|-------|
| `create_rgb(client)` | red, green, blue |
| `create_vegetation(client)` | nir, red, green, rededge1–3 |
| `create_agriculture(client)` | blue, green, red, rededge1–3, nir, swir16 |
| `create_analysis_ready(client)` | blue, green, red, nir, swir16, swir22 |

To pick bands yourself, use `Sentinel2CollectionHelper(client, assets=[...])`. Other ready-made band lists are in `Sentinel2CollectionHelper.BAND_COMBINATIONS` (for example `false_color_nir`, `water`, `bands_10m`). `calculate_ndvi()` and `calculate_ndwi()` add the index to a datacube.

## Sentinel-1

`Sentinel1CollectionHelper` works on the `sentinel-1-rtc` collection (radiometrically terrain-corrected backscatter).

```python
from earthdaily.platform.helpers.collections import Sentinel1CollectionHelper

s1 = Sentinel1CollectionHelper.create_dual_pol(client)  # vv and vh

items = s1.get_items(bbox=[-122.5, 37.7, -122.3, 37.9], datetime="2024-07-01/2024-07-31")
items = s1.filter_by_polarization(items, ["vv", "vh"])
datacube = s1.create_datacube(items=items)
```

Presets: `create_dual_pol` (vv, vh), `create_single_pol_vv`, `create_single_pol_vh` and `create_single_pol_hh`.

## API reference

### Sentinel2CollectionHelper

::: earthdaily.platform.helpers.collections.sentinel2.Sentinel2CollectionHelper
    options:
      heading_level: 4
      show_root_heading: false
      show_source: false

### Sentinel1CollectionHelper

::: earthdaily.platform.helpers.collections.sentinel1.Sentinel1CollectionHelper
    options:
      heading_level: 4
      show_root_heading: false
      show_source: false
