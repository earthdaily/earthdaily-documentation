---
title: Search and Items
description: Search the EarthPlatform STAC catalog, read, create, update and delete STAC items, and download assets with the earthdaily Python client
keywords:
  - PlatformService
  - STAC search
  - pystac-client
  - STAC item management
  - asset download
  - concurrent search
---

# Search and Items

`client.platform` gives access to the [EarthPlatform STAC API](../api/index.md). Install it with `pip install "earthdaily[platform]"`.

| Task | Use | Page |
|------|-----|------|
| Search the catalog | `client.platform.search()` or `client.platform.pystac_client` | This page |
| Read, create, update or delete one item | `client.platform.stac_item` | This page |
| Download an item's assets | `client.platform.stac_item.download_assets()` | This page |
| Export, add or delete items in bulk | `client.platform.bulk_search`, `bulk_insert`, `bulk_delete` | [Bulk Jobs](bulk-jobs.md) |
| Search and build datacubes for Sentinel-1 or Sentinel-2 in one call | `Sentinel1CollectionHelper`, `Sentinel2CollectionHelper` | [Collection Helpers](collection-helpers.md) |

## Search the catalog

`client.platform.search()` accepts every parameter of [pystac-client's `Client.search()`](https://pystac-client.readthedocs.io/en/stable/api.html#pystac_client.Client.search) (`collections`, `bbox`, `intersects`, `datetime`, `query`, `max_items`...) and returns a `pystac.ItemCollection`.

```python
items = client.platform.search(
    collections=["sentinel-2-l2a"],
    bbox=[-122.5, 37.7, -122.3, 37.9],
    datetime="2024-07-01/2024-07-31",
    query={"eo:cloud_cover": {"lt": 20}},
    max_items=50,
)
```

### Faster searches over long periods

For long date ranges, pass `days_per_chunk` to split the period into chunks that are searched in parallel (up to 10 threads):

```python
items = client.platform.search(
    collections=["sentinel-2-l2a"],
    bbox=[-122.5, 37.5, -121.5, 38.5],
    datetime="2023-01-01/2024-12-31",
    days_per_chunk="auto",      # or a number of days, e.g. 30
    max_items_per_chunk=500,    # replaces max_items in chunked mode
)
```

!!! warning
    In chunked mode, `max_items` raises a `ValueError`: use `max_items_per_chunk` instead. Chunking also needs a closed date range (no `..`).

### Using pystac-client directly

`client.platform.pystac_client` is an authenticated [pystac-client](https://pystac-client.readthedocs.io/) `Client`, for anything `search()` doesn't cover:

```python
for collection in client.platform.pystac_client.get_all_collections():
    print(collection.id, collection.title)

sentinel2 = client.platform.pystac_client.get_collection("sentinel-2-l2a")
```

See [Python Examples](../api/api-usage/python.md) for more pystac-client queries, and [STAC Specification](../api/api-design/stac.md) for the query syntax.

## Manage STAC items

`client.platform.stac_item` reads and writes individual items. Methods take a `return_format`: `"dict"` (default), `"json"` or `"pystac"`.

```python
stac_items = client.platform.stac_item

item = stac_items.get_item("sentinel-2-l2a", "<item-id>", return_format="pystac")

stac_items.create_item(
    collection_id="my-collection",
    item_data={
        "type": "Feature",
        "stac_version": "1.0.0",
        "id": "item-123",
        "geometry": {"type": "Point", "coordinates": [-67.7, -37.8]},
        "properties": {"datetime": "2024-01-01T00:00:00Z"},
        "links": [],
        "assets": {},
    },
)

stac_items.update_item("my-collection", "item-123", item_data={"properties": {"datetime": "2024-01-02T00:00:00Z"}})
stac_items.delete_item("my-collection", "item-123")
```

You can only create, update or delete items in collections your account owns.

## Download assets

`download_assets()` downloads an item's assets in parallel and returns a dictionary of asset key to local file path. `item` can be a `pystac.Item`, a dictionary or an item ID.

```python
paths = client.platform.stac_item.download_assets(
    item=item,
    asset_keys=["red", "green", "blue"],  # omit to download every asset
    output_dir="./downloads",
    max_workers=3,
)
```

!!! note "Which link is downloaded"
    By default, the client downloads from each asset's `alternate.download.href`. Assets without that link are skipped with a warning, not downloaded from their main `href`. To download from the main `href`, pass `href_type=None`. To raise an error instead of skipping, pass `continue_on_error=False`.

## API reference

### PlatformService

::: earthdaily.platform.PlatformService
    options:
      heading_level: 4
      show_root_heading: false
      docstring_style: numpy
      show_source: false

### StacItemService

::: earthdaily.platform._stac_item.StacItemService
    options:
      heading_level: 4
      show_root_heading: false
      docstring_style: numpy
      show_source: false
