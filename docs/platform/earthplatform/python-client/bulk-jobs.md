---
title: Bulk Jobs
description: Run bulk search exports, bulk inserts and bulk deletes of STAC items on EarthPlatform with the earthdaily Python client
keywords:
  - bulk search
  - bulk insert
  - bulk delete
  - BulkSearchService
  - STAC items
  - EarthPlatform jobs
---

# Bulk Jobs

Bulk jobs run on the platform, so they handle volumes that would be slow or rate-limited as individual requests. Each job follows the same pattern: create it, then poll its status with `fetch(job_id)`.

Install the `platform` extra: `pip install "earthdaily[platform]"`.

## Bulk search: export a large result set

```python
from pathlib import Path

job = client.platform.bulk_search.create(
    collections=["sentinel-2-l2a"],
    datetime="2024-01-01T00:00:00Z/2024-02-01T00:00:00Z",
    bbox=[-74.2, 40.6, -73.9, 40.9],
    limit=1000,
    export_format="stacjson",
)

status = client.platform.bulk_search.fetch(job.job_id)
if status.status == "COMPLETED":
    status.download_assets(save_location=Path("./bulk_results"))
```

## Bulk insert: add items to your collection

Put each item in its own folder, named after the item ID and containing `<item_id>.json` plus any local assets to upload:

```text
stac_items/
├── item-1/
│   └── item-1.json
└── item-2/
    └── item-2.json
```

```python
from pathlib import Path

job = client.platform.bulk_insert.create(
    collection_id="my-collection",
    error_handling_mode="CONTINUE",      # or "STOP" on the first error
    conflict_resolution_mode="SKIP",     # or "OVERRIDE" existing items
)

bundle = client.platform.bulk_insert.zip_dir(Path("./stac_items"))
job.upload(bundle)
job.start()

status = client.platform.bulk_insert.fetch(job.job_id)
print(status.status, status.items_written_count, status.items_error_count)
```

## Bulk delete: remove items from your collection

Upload a JSON file containing an array of unique item IDs:

```python
import json
from pathlib import Path

ids_file = Path("./items_to_delete.json")
ids_file.write_text(json.dumps(["item-1", "item-2", "item-3"]))

job = client.platform.bulk_delete.create(collection_id="my-collection")
job.upload(ids_file)
job.start()

status = client.platform.bulk_delete.fetch(job.job_id)
print(status.status, status.items_deleted_count, status.items_error_count)
```

!!! danger
    Bulk delete permanently removes the items. Check the ID list before calling `start()`.

## API reference

### BulkSearchService

::: earthdaily.platform._bulk_search.BulkSearchService
    options:
      heading_level: 4
      show_root_heading: false
      docstring_style: numpy
      show_source: false

### BulkInsertService

::: earthdaily.platform._bulk_insert.BulkInsertService
    options:
      heading_level: 4
      show_root_heading: false
      docstring_style: numpy
      show_source: false

### BulkDeleteService

::: earthdaily.platform._bulk_delete.BulkDeleteService
    options:
      heading_level: 4
      show_root_heading: false
      docstring_style: numpy
      show_source: false
