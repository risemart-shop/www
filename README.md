# risemart.shop

[![Pages](https://github.com/risemart-shop/www/actions/workflows/pages.yml/badge.svg)](https://github.com/risemart-shop/www/actions/workflows/pages.yml)

Pre-launch site for Risemart, an online storefront platform for Thai shops. Built with Astro and Tailwind CSS.

[Website](https://risemart.shop) · [Preview](#preview) · [Brand Kit v2.1.0](https://github.com/risemart-shop/brand/releases/tag/v2.1.0) · [Design system](docs/design-system.md)

## Features

- Preview a shop link, browse sample products, and add items to a demo cart.
- Try eight storefront designs and preview them on desktop and mobile.
- Walk through checkout, PromptPay slip checks, and order management.
- Read the Pilot plan and online store guides in Thai or English.

## Preview

![Risemart landing page and storefront demo in light mode](./docs/preview.png#gh-light-mode-only)
![Risemart landing page and storefront demo in dark mode](./docs/preview-dark.png#gh-dark-mode-only)

## Usage

Use Bun 1.4.5 and Node.js 22.23.4 or later.

```sh
bun install --frozen-lockfile
bun run dev
```

Open [Thai](http://localhost:3000/th/) or [English](http://localhost:3000/en/). The root route uses the saved language or the browser language.

| Command           | Action                             |
| ----------------- | ---------------------------------- |
| `bun run dev`     | Start the dev server on port 3000  |
| `bun run check`   | Check Astro and TypeScript         |
| `bun run build`   | Build the static site into `dist/` |
| `bun run preview` | Serve the built site on port 3000  |

After `bun run build`, run `node --test tests/search-discovery.test.mjs` to verify the generated sitemap, language links, and discovery metadata.

## Deploy

The [Pages workflow](.github/workflows/pages.yml) checks, builds, and tests pull requests to `main`. Only a successful run on `main` can publish `dist/` to GitHub Pages. [`public/CNAME`](public/CNAME) sets the custom domain.

## License

The Risemart name and logo © 2026 Risemart. All rights reserved.
