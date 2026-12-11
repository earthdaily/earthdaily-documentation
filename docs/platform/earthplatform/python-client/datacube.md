---
title: Datacube Service
description: Build xarray datacubes from STAC items with the earthdaily Python client, then mask clouds, compute spectral indices, aggregate over time and extract zonal statistics
keywords:
  - datacube
  - DatacubeService
  - xarray
  - odc-stac
  - cloud masking
  - spectral indices
  - zonal statistics
  - time series
---

# Datacube Service

`client.datacube` turns STAC items into a `Datacube`: an [xarray](https://docs.xarray.dev/) dataset with `time`, `y` and `x` dimensions and one variable per band, loaded lazily with [odc-stac](https://odc-stac.readthedocs.io/) and Dask. Install it with `pip install "earthdaily[datacube]"`.

Every `Datacube` operation returns a new `Datacube`, so you can chain them. The underlying `xarray.Dataset` is always available as `datacube.data`.

## Create a datacube

```python
items = client.platform.search(
    collections=["sentinel-2-l2a"],
    bbox=[-122.5, 37.7, -122.3, 37.9],
    datetime="2024-07-01/2024-07-31",
    query={"eo:cloud_cover": {"lt": 20}},
)

datacube = client.datacube.create(
    items=items,
    assets=["red", "green", "blue", "nir", "scl"],
    resolution=60,  # passed to odc.stac.load, in CRS units
)

print(datacube.shape)       # {"time": ..., "y": ..., "x": ...}
print(datacube.bands)
```

Useful `create()` options:

| Option | Effect |
|--------|--------|
| `assets` | Bands to load. A dictionary renames them, for example `{"B04": "red"}`. |
| `bbox` / `intersects` | Restrict the load to an area. `intersects` accepts GeoJSON, WKT, a GeoDataFrame or a shapely geometry. |
| `apply_scale_offset=True` | Convert raw values to physical units (for example 0–1 reflectance) using the items' `raster:bands` metadata. |
| `deduplicate_by` | Drop duplicate items that share these properties, keeping the `"last"` (default) or `"first"`. |
| `resolution`, `crs`, `resampling`, `pool`, `fail_on_error` | Passed to `odc.stac.load()`. Set `pool` to your CPU count to speed up creation; `fail_on_error=False` skips assets that fail to load. |

!!! note "Asset links"
    Like asset downloads, datacubes read each asset's `alternate.download.href` by default (`replace_href_with`). If loads fail with AWS credential errors while `boto3` is installed, set the environment variable `AWS_NO_SIGN_REQUEST=YES`.

## Mask clouds

`apply_mask()` masks pixels using a quality band. Choose **one** of `clear_values` (keep these values), `exclude_values` (remove these values) or `custom_mask_function`.

```python
# Sentinel-2 scene classification: drop cloud shadows (3), clouds (8, 9) and cirrus (10)
masked = datacube.apply_mask(
    mask_band="scl",
    exclude_values=[3, 8, 9, 10],
    clear_cover=50,   # drop dates with less than 50% clear pixels
)
```

With `mask_statistics=True` (the default), each date gets `clear_pixels` and `clear_percent` coordinates. Pass `intersects` or `bbox` to compute them over a specific area.

## Analyze

```python
# Spectral indices (any index from spyndex / Awesome Spectral Indices)
with_ndvi = masked.add_indices(["NDVI"], R=masked.data["red"], N=masked.data["nir"])

# Time
july = with_ndvi.select_time("2024-07-01", "2024-07-31")
monthly = with_ndvi.temporal_aggregate(method="median", freq="1ME")
weekly = with_ndvi.resample(freq="7D", method="mean")
smoothed = with_ndvi.whittaker(beta=10000)

# Space
field = {"type": "Polygon", "coordinates": [[[-122.45, 37.75], [-122.40, 37.75], [-122.40, 37.80], [-122.45, 37.80], [-122.45, 37.75]]]}
clipped = with_ndvi.clip(field)
stats = with_ndvi.zonal_stats(field, reducers=["mean", "std"])
```

| Method | What it does |
|--------|--------------|
| `add_indices(indices, **params)` | Adds spectral indices computed with [spyndex](https://spyndex.readthedocs.io/). Pass the bands each index needs (`R`, `N`, `G`, `B`...). |
| `select_time(start, end)` / `select_time(time=...)` | Keeps a date range or specific acquisitions. |
| `temporal_aggregate(method, freq)` | Aggregates over time periods (pandas frequency, default `"1ME"` = monthly). Methods: `mean`, `median`, `min`, `max`, `sum`, `std`, `var`. |
| `resample(freq, method)` | Resamples the time series to a regular frequency. |
| `whittaker(beta, weights)` | Smooths the time series with a Whittaker filter. Higher `beta` = smoother. |
| `clip(geometry)` | Clips to a GeoJSON, WKT or GeoDataFrame geometry. |
| `zonal_stats(geometry, reducers)` | Statistics per polygon. Returns an `xarray.Dataset` with `feature` and `zonal_statistics` dimensions. Reducers: `mean`, `median`, `min`, `max`, `sum`, `std`, `var`, `mode`. |
| `merge(other)` | Combines two datacubes. |
| `rechunk(chunks)` | Changes the Dask chunking, for example `{"x": 512, "y": 512, "time": 1}`. |

## Visualize and export

```python
datacube.plot_rgb(red="red", green="green", blue="blue")
with_ndvi.plot_band("NDVI", cmap="RdYlGn", robust=True)
datacube.thumbnail(time_index=0)
print(datacube.info())  # dimensions, bands, CRS, resolution, extent, time range
```

Properties: `bands`, `timestamps`, `crs`, `resolution`, `shape`, `extent`.

To write a GeoTIFF, use the [rioxarray](https://corteva.github.io/rioxarray/) accessor (installed with the datacube extra) on `datacube.data`:

```python
import rioxarray  # noqa: F401  registers the .rio accessor

rgb = (
    datacube.data[["red", "green", "blue"]]
    .isel(time=0)
    .to_array(dim="band")
    .transpose("band", "y", "x")
)
rgb.rio.to_raster("rgb.tif", dtype="float32", compress="deflate", tiled=True)
```

## API reference

!!! info
    Several `Datacube` methods don't have docstrings yet, so only their signatures appear below. The tables above describe what they do.

### DatacubeService.create

`create()` passes its arguments to `build_datacube`, documented here:

::: earthdaily.datacube._builder.build_datacube
    options:
      heading_level: 4
      show_root_heading: false
      docstring_style: numpy
      show_source: false

### Datacube

::: earthdaily.datacube._datacube.Datacube
    options:
      heading_level: 4
      show_root_heading: false
      docstring_style: numpy
      show_source: false
      show_if_no_docstring: true
      filters:
        - "!^_"
        - "!^with_dataset$"

### Masking

::: earthdaily.datacube._masking.apply_cloud_mask
    options:
      heading_level: 4
      docstring_style: numpy
      show_source: false

### Zonal statistics

::: earthdaily.datacube._zonal.compute_zonal_stats
    options:
      heading_level: 4
      docstring_style: numpy
      show_source: false

### Exceptions

::: earthdaily.datacube.exceptions
    options:
      heading_level: 4
      show_root_heading: false
      show_source: false
      show_if_no_docstring: true
