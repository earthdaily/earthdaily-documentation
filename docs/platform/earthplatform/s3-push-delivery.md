---
title: S3 Push Delivery
description: Set up your own Amazon S3 bucket to receive EarthDaily products automatically as they are produced
keywords:
  - S3 push delivery
  - Amazon S3
  - bucket policy
  - S3 event notifications
  - product delivery
  - STAC item
  - cross-account access
---

# S3 Push Delivery

## Introduction

With S3 push delivery, every new product in your subscriptions is written to **your own Amazon S3 bucket** as soon as it is produced. You do not poll an API or download anything by hand, and the data lands in your account, in your region, under your own lifecycle and retention rules.

Setting it up takes two decisions on your side:

1. Which bucket, and which folder inside it
2. How EarthDaily is allowed to write to that bucket

This page covers both, and how to be notified when products arrive.

## What you will need

- An Amazon S3 bucket you control, in the AWS region of your choice.
- Permission to edit that bucket's policy.

## 1. Choose a bucket and folder

Delivery writes to a bucket, optionally under a folder of your choosing:

```
s3://your-bucket
s3://your-bucket/earthdaily
```

Each product is written to its own folder, so nothing is ever overwritten:

```
<your folder>/<collection>/<product id>/
```

Each file of a product is copied separately, so you can read it in place. Every delivery includes the product's **STAC item JSON** alongside the data files, so each folder is self-describing and can be indexed without calling our API.

!!! tip "Use a dedicated folder"
    Giving EarthDaily a folder rather than the whole bucket keeps the permission you grant as narrow as possible, and makes lifecycle rules and cost allocation easier to apply later.

## 2. Let EarthDaily write to your bucket

You grant our delivery role permission to write to your bucket with a bucket policy. No credentials are exchanged.

**Set Object Ownership to "Bucket owner enforced"** on the bucket. This makes you the owner of every delivered object, so your own account controls access to the data from the moment it lands.

Then add this statement to your bucket policy, replacing the placeholders:

```json
{
  "Sid": "AllowEarthDailyDelivery",
  "Effect": "Allow",
  "Principal": { "AWS": "arn:aws:iam::<earthdaily-account-id>:root" },
  "Action": ["s3:PutObject", "s3:PutObjectAcl", "s3:AbortMultipartUpload"],
  "Resource": "arn:aws:s3:::<your-bucket>/<your-folder>/*",
  "Condition": {
    "ArnEquals": { "aws:PrincipalArn": "<earthdaily-delivery-role-arn>" }
  }
}
```

Contact your account manager, or [submit a ticket on the EarthDaily support portal](https://earthdaily.atlassian.net/servicedesk/customer/portal/107), for the account ID and role ARN to use. The `ArnEquals` condition narrows the grant to that single role rather than to our whole account, so leave it in.

If your bucket is encrypted with a **customer-managed KMS key**, the key policy must also allow that same principal `kms:GenerateDataKey` and `kms:Decrypt` on the key. Buckets using SSE-S3 need nothing extra.

## 3. Optional: get notified when a product arrives

If you want to trigger processing as products land, set up [Amazon S3 Event Notifications](https://docs.aws.amazon.com/AmazonS3/latest/userguide/EventNotifications.html) on your bucket for `s3:ObjectCreated:*` events. Filter them on your delivery folder's prefix and send them to an SNS topic, an SQS queue or a Lambda function in your account. Everything stays in your account, and you need nothing from us.

S3 sends one event per object, so a product produces several events. To react once per product, filter on the STAC item JSON (for example with a `.json` suffix filter) and read the asset list from it.

## 4. Send us the details

Contact your account manager, or [submit a ticket on the EarthDaily support portal](https://earthdaily.atlassian.net/servicedesk/customer/portal/107), with:

- Bucket name and folder
- Bucket region
- Confirmation that the bucket policy is applied
- A contact we can reach if a delivery fails

We will confirm once delivery is enabled. The first product published in your collections after that will arrive automatically.

## Checking the first delivery

When the next product is produced, look under `<your folder>/<collection>/<product id>/`. You should see the data files and the STAC item JSON.

## If nothing arrives

Work through these before contacting us; most cases are one of the first three.

- **Check the folder path.** Products land under `<your folder>/<collection>/<product id>/`, not directly in the folder you gave us.
- **Check the bucket policy.** The bucket name, the folder and the trailing `/*` in `Resource` all have to match what you told us, and the principal has to be the exact role ARN we gave you.
- **Check Object Ownership** is set to Bucket owner enforced.
- **Check your KMS key policy**, if the bucket uses a customer-managed key.
- **If S3 event notifications are missing but files are arriving**, check the event types, the prefix and suffix filters, and the destination's access policy.

If all of these look right, contact your account manager, or [submit a ticket on the EarthDaily support portal](https://earthdaily.atlassian.net/servicedesk/customer/portal/107), with your bucket name, the collection, and the date you expected a product. 
