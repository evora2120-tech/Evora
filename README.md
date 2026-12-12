# Evora

Product picks site built with [Astro](https://astro.build), hosted on Cloudflare Pages.
Address: https://evora-picks.pages.dev/
Every push to `main` rebuilds and redeploys the site automatically.

The old address https://evora2120-tech.github.io/Evora/ only holds redirect pages that send visitors to the new address
(`.github/workflows/redirect-old-address.yml` and `scripts/make-redirects.mjs`). Don't edit those unless the address changes.

## Add a product (this is what Make writes)

Create one file per product at `src/content/products/<file-name>.md`.
Use a unique file name, for example `2026-11-26-christmas-gnome.md`.

```md
---
title: "Plush Christmas gnome set of 3"
amazonUrl: "https://www.amazon.com/dp/XXXXXXXXXX?tag=your-tag-20"
category: "seasonal"
image: "https://example.com/permanent-image.jpg"
imageAlt: "Three plush gnomes on a mantel"
summary: "Short, original summary of the product."
bestFor: "Mantel and shelf decor"
pros:
  - "First pro"
cons:
  - "First con"
date: 2026-11-26
indexed: false
---
Optional extra text in Markdown.
```

Notes:
- Only `title` and `amazonUrl` are required. Everything else is optional.
- Wrap text values in double quotes and escape any double quote inside them as `\"`.
- `image` must be a permanent link (not one that expires).
- Don't add prices.
- `indexed: false` keeps the page out of Google. Change it to `true` once the page has real content.
- `category` can be any text. Starting categories are set in `src/config.ts`.

## Add a guide

Create `src/content/guides/<file-name>.md`:

```md
---
title: "Best desk organizers for small spaces"
description: "One or two sentences that say what the guide helps with."
date: 2026-11-26
category: "office-desk"
products:
  - "2026-11-26-example-product"
---
Write the introduction and buying advice here in Markdown.
```

Guides are always indexed. `products` lists product file names without `.md`.

## Settings

- `src/config.ts`: site name, categories, disclosure line, contact email (leave empty to hide the Contact link).
- `astro.config.mjs`: `site` and `base`. With a custom domain, change `site` to it and keep `base` as `'/'`.

## Run locally

```sh
npm install
npm run dev
```
