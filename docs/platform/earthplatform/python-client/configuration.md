---
title: Client Configuration
description: Configure EDSConfig and EDSClient in the earthdaily Python client, including credentials, retries, asset access modes and platform cookies
keywords:
  - EDSConfig
  - EDSClient
  - Python client configuration
  - API credentials
  - retry configuration
  - asset access mode
  - platform cookie
---

# Client Configuration

`EDSConfig` holds your credentials and client settings. `EDSClient` uses it to authenticate and gives you access to the [platform](platform.md) (including [bulk jobs](bulk-jobs.md)), [ordering](ordering.md) and [datacube](datacube.md) services.

## Where settings come from

For each credential, `EDSConfig` uses the first value it finds:

1. A parameter passed to `EDSConfig(...)`.
2. The configuration file passed with `json_path`, `toml_path` or `ini_path` (with `ini_profile`, default `default`), if any. The file uses the same keys as the environment variables.
3. Otherwise, the environment variables `EDS_CLIENT_ID`, `EDS_SECRET`, `EDS_AUTH_URL` and `EDS_API_URL`.

`base_url` defaults to `https://api.earthdaily.com`. If a required credential is still missing, `EDSConfig` raises a `ValueError` that lists it.

```python
from earthdaily import EDSClient, EDSConfig

# From environment variables or a .env file loaded beforehand
client = EDSClient(EDSConfig())

# Or explicitly
config = EDSConfig(
    client_id="EARTHDAILY_API_TOKEN",
    client_secret="<client_secret>",
    token_url="https://api.earthdaily.com/account_management/v1/authentication/api_tokens/exchange",
    base_url="https://api.earthdaily.com",
)
client = EDSClient(config)
```

## Retries

Requests that fail with a transient error (HTTP 429, 500, 502, 503 or 504) are retried with exponential backoff.

| Setting | Default | Effect |
|---------|---------|--------|
| `max_retries` | `3` | Maximum number of attempts |
| `retry_backoff_factor` | `1.0` | Delay is `factor × 2^(retry − 1)` seconds: 1 s, 2 s, 4 s with the default |

```python
config = EDSConfig(max_retries=5, retry_backoff_factor=2.0)  # 2 s, 4 s, 8 s, ...
```

## Asset access modes

`asset_access_mode` controls which asset URLs the API returns in STAC items:

| Value | Asset URLs | Use it when |
|-------|------------|-------------|
| `"presigned-urls"` (default) | Signed HTTPS URLs that expire | You read assets directly with rasterio, GDAL or odc-stac |
| `"proxy-urls"` | Authenticated proxy URLs | You want URLs that go through the platform. GDAL needs a platform cookie to read them (see below) |
| `"raw"` | The URLs as stored in the catalog, unsigned | You access storage with your own credentials |

The client sets the matching request header for you: `X-Signed-Asset-Urls` (see [Endpoints](../api/api-usage/endpoints.md)) or `X-Proxy-Asset-Urls`.

## Reading proxy URLs with GDAL (platform cookie)

GDAL and rasterio can't send a bearer token, so proxy URLs need a short-lived cookie. The client can write it to a Netscape-format cookie file that you pass to GDAL:

```python
import rasterio
from earthdaily import EDSClient, EDSConfig

config = EDSConfig(
    asset_access_mode="proxy-urls",
    platform_cookie_enabled=True,
    platform_cookie_auto_refresh=True,  # refresh the file in the background
)

with EDSClient(config) as client:
    cookie_file = client.get_platform_cookie_file(path="/tmp/earthdaily-cookies.txt")

    with rasterio.Env(GDAL_HTTP_COOKIEFILE=str(cookie_file)):
        ...  # rasterio.open(...), odc.stac.load(...)
```

- You must pass `path`, and its parent folder must already exist. The file contains a credential, so keep it out of your repository.
- Leaving the `with` block (or calling `client.close()`) stops the refresh thread and deletes the cookie file.

## Errors

API failures raise `earthdaily.exceptions.EDSAPIError`. Its `status_code` and `body` attributes hold the HTTP status and the response body, which usually explains what went wrong.

```python
from earthdaily.exceptions import EDSAPIError

try:
    client.platform.stac_item.get_item("my-collection", "missing-item")
except EDSAPIError as error:
    print(error.status_code, error.body)
```

## API reference

### EDSConfig

::: earthdaily._eds_config.EDSConfig
    options:
      heading_level: 4
      show_root_heading: false
      docstring_style: numpy
      members: false
      show_source: false

### EDSClient

::: earthdaily._eds_client.EDSClient
    options:
      heading_level: 4
      show_root_heading: false
      docstring_style: numpy
      show_source: false
      filters:
        - "!^_"
        - "!^internal$"

### Exceptions

::: earthdaily.exceptions
    options:
      heading_level: 4
      show_root_heading: false
      show_source: false
