---
title: EarthDaily Python Client
description: Install and configure the earthdaily Python package to search, manage, order and analyze EarthPlatform data from Python
keywords:
  - EarthDaily Python client
  - earthdaily package
  - Python SDK
  - EDSClient
  - STAC API
  - datacube
  - pip install earthdaily
---

# EarthDaily Python Client

The [`earthdaily`](https://pypi.org/project/earthdaily/) package is the official Python client for EarthPlatform. It wraps the [EarthPlatform STAC API](../api/index.md) and adds helpers for common workflows: searching the catalog, managing STAC items, running bulk jobs, ordering EarthDaily Constellation (EDC) imagery and building analysis-ready datacubes.

!!! info "Documented version"
    These pages document **earthdaily 2.1.0**. The source code, changelog and issue tracker are on [GitHub](https://github.com/earthdaily/earthdaily-python-client).

## Installation

The client requires Python 3.11 or later. The base package only contains the client and authentication. Install the extras for the features you need:

| Install command | Adds |
|-----------------|------|
| `pip install earthdaily` | Client, configuration and authentication only |
| `pip install "earthdaily[platform]"` | STAC search, item management, bulk jobs and asset downloads (recommended) |
| `pip install "earthdaily[ordering]"` | EDC ordering |
| `pip install "earthdaily[datacube]"` | Datacube creation and analysis (xarray, odc-stac, rasterio) |
| `pip install "earthdaily[platform,ordering,datacube,utils]"` | Everything, plus `python-dotenv` and Jupyter |

Calling a service whose extra isn't installed raises an `ImportError` that names the missing extra.

!!! note "Upgrading from v1"
    The legacy module (`client.legacy`) was removed in v2.0.0. If you rely on the v1 datacube features, pin `earthdaily<2.0.0`. The v1 line only receives security and critical bug fixes.

## Credentials

The client authenticates with OAuth client credentials. Generate them in the [Account Management Console](https://console.earthdaily.com/account) with **Provision New API Credentials**. See [API Authentication](../getting-started/authentication.md) for details.

Store them in a `.env` file (or as environment variables):

```bash
EDS_CLIENT_ID=EARTHDAILY_API_TOKEN
EDS_SECRET=<client_secret from the Account Management Console>
EDS_AUTH_URL=https://api.earthdaily.com/account_management/v1/authentication/api_tokens/exchange
EDS_API_URL=https://api.earthdaily.com
```

!!! warning
    Never commit your `.env` file. Add it to `.gitignore`.

## Quick start

```python
from dotenv import load_dotenv  # pip install "earthdaily[utils]"
from earthdaily import EDSClient, EDSConfig

load_dotenv(".env")

client = EDSClient(EDSConfig())

# List the collections you can access
for collection in client.platform.pystac_client.get_all_collections():
    print(collection.id)

# Search Sentinel-2 L2A scenes over an area and period
items = client.platform.search(
    collections=["sentinel-2-l2a"],
    bbox=[-122.5, 37.7, -122.3, 37.9],
    datetime="2024-07-01/2024-07-15",
    query={"eo:cloud_cover": {"lt": 20}},
    max_items=10,
)

print(f"Found {len(items)} items")
```

## How the client is organized

Everything starts from an `EDSClient`. Each service is created the first time you use it.

| Service | What it does | Page |
|---------|--------------|------|
| `EDSConfig`, `EDSClient` | Credentials, endpoints, retries, asset access mode | [Configuration](configuration.md) |
| `client.platform` | STAC search, item create/read/update/delete, asset downloads | [Search and Items](platform.md) |
| `client.platform.bulk_*` | Bulk search exports, bulk inserts and bulk deletes | [Bulk Jobs](bulk-jobs.md) |
| `Sentinel1CollectionHelper`, `Sentinel2CollectionHelper` | Sentinel presets: search and build a datacube in one call | [Collection Helpers](collection-helpers.md) |
| `client.ordering.edc` | Order EarthDaily Constellation products and track their status | [Ordering](ordering.md) |
| `client.datacube` | Build xarray datacubes from STAC items, then mask, aggregate, compute indices and zonal statistics | [Datacube](datacube.md) |

## Examples

- [Example scripts](https://github.com/earthdaily/earthdaily-python-client/tree/main/examples): bulk search, concurrent search, asset download, ordering and datacube.
- [Example notebooks](../examples.md): getting started, datacubes and EarthMosaics use cases.

## Getting help

- Report bugs or request features in the [GitHub issue tracker](https://github.com/earthdaily/earthdaily-python-client/issues).
- For account or data access questions, see [Help](../../../support/help.md).
