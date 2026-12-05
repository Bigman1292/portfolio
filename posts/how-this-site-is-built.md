---
title: How this website is built and secured
date: 2026-12-04
description: A static site on AWS with a private bucket, strict security headers, and no stored keys.
---

I wanted my portfolio to be a small security project too, not just a page about security. This post walks
through how it is hosted and the choices I made to keep it locked down.

## The setup

- **The site** is built with Vite, React, and TypeScript, and [the code is public on GitHub](https://github.com/Bigman1292/portfolio).
  It compiles to plain HTML, CSS, and JavaScript files,
  so there is no server code or database to attack.
- **Storage** is a private Amazon S3 bucket. Block Public Access stays on, and the bucket is never publicly
  readable.
- **Delivery** goes through Amazon CloudFront. Origin Access Control means only CloudFront can read the bucket,
  so requests sent straight to S3 get `403 Forbidden`.
- **Protection** comes from AWS WAF, attached to the CloudFront distribution.
- **The domain** is registered at Cloudflare, with an AWS Certificate Manager certificate for HTTPS.

## Deploys without stored keys

Every push to the `main` branch builds and publishes the site with GitHub Actions. Instead of saving AWS access
keys in GitHub, the workflow signs in with OpenID Connect (OIDC) and gets credentials that expire after
15 minutes.

The AWS role it uses follows least privilege:

1. It only trusts this repository's `main` branch.
2. It can only list, upload, and delete files in one bucket.
3. It can only clear the cache of one CloudFront distribution.

## Security headers

Every page is sent with a strict Content Security Policy, set by a CloudFront Function:

```
Content-Security-Policy: default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self'; font-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'
```

It blocks anything that does not come from this site, including inline scripts. That rule shaped the code: no
inline scripts or styles anywhere, and even the theme switch loads from its own file.

## What's next

Next I'm testing the site from the outside: security header scans, accessibility checks, and confirming that
nothing can be reached except through CloudFront.
