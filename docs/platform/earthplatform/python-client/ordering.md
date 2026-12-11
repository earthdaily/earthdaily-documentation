---
title: Ordering Service
description: Order EarthDaily Constellation (EDC) products from catalog items and track order status with the earthdaily Python client
keywords:
  - OrderingService
  - EDC ordering
  - EarthDaily Constellation
  - EdcOrdersService
  - order status
  - line items
---

# Ordering Service

`client.ordering.edc` orders processed [EarthDaily Constellation (EDC)](../../../data/edc-product-introduction.md) products from catalog items, then tracks their processing. Install it with `pip install "earthdaily[ordering]"`. Add the `platform` extra too if you search the catalog first.

Ordering requires EDC access on your account. To order through a user interface instead, see [Subscription Manager](../uis/subscription-manager.md).

## Place an order

Pass the catalog items to process, as item IDs or `pystac.Item` objects, and a product type:

```python
from earthdaily.ordering import EdcProductType

order = client.ordering.edc.create(
    items=[
        "20221215T054109.675400Z_EarthDaily03VNIR_Catalog_L1C_TOA_4dd3e27c",
        "20221215T054108.961449Z_EarthDaily03VNIR_Catalog_L1C_TOA_1507bf9d",
    ],
    product_type=EdcProductType.VISUAL_RGB,
)

print(order.id, order.tracking_id, order.submission_date)
for line_item in order.line_items or []:
    print(line_item.order_name, line_item.state)
```

| `product_type` | API value |
|----------------|-----------|
| `EdcProductType.VISUAL_RGB` | `"VISUAL_RGB"` |
| `EdcProductType.SCIENCE_ORTHO` | `"SCIENCE_ORTHO"` |

Strings are accepted in any case (`"visual_rgb"` works). Each item becomes one line item. To name them, pass `order_name_suffix`; otherwise each line item gets a random suffix.

## Track an order

```python
order = client.ordering.edc.get(order.id)

for line_item in client.ordering.edc.get_line_items(order.id):
    print(line_item.order_name, line_item.state)
    for product in line_item.processed_products or []:
        print("  ", product.collection, product.state)
```

When a line item has been processed, its `processed_products` list the collections where the output items were published. You can then find them with [`client.platform.search()`](platform.md#search-the-catalog).

## API reference

### EdcOrdersService

::: earthdaily.ordering._edc_orders.EdcOrdersService
    options:
      heading_level: 4
      show_root_heading: false
      docstring_style: numpy
      show_source: false
      show_if_no_docstring: true

### Order models

::: earthdaily.ordering._edc_orders.EdcOrder
    options:
      heading_level: 4
      docstring_style: numpy
      show_source: false
      show_if_no_docstring: true
      members: false

::: earthdaily.ordering._edc_orders.EdcLineItem
    options:
      heading_level: 4
      docstring_style: numpy
      show_source: false
      show_if_no_docstring: true
      members: false

::: earthdaily.ordering._edc_orders.EdcProcessedProduct
    options:
      heading_level: 4
      docstring_style: numpy
      show_source: false
      show_if_no_docstring: true
      members: false

::: earthdaily.ordering._edc_orders.EdcProductType
    options:
      heading_level: 4
      show_source: false
      show_if_no_docstring: true
