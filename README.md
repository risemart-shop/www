# risemart.shop

[![Pages](https://github.com/risemart-shop/www/actions/workflows/pages.yml/badge.svg)](https://github.com/risemart-shop/www/actions/workflows/pages.yml)

Risemart's Thai and English pre-launch site. It explains the planned Pilot and lets visitors try examples of storefronts, orders, and PromptPay slip checks.

[Live site](https://risemart.shop) · [Brand kit](https://github.com/risemart-shop/brand)

## Run locally

Use Bun 1.4.5 and Node.js 22.23.4 or later.

```sh
bun install --frozen-lockfile
bun run dev
```

Open <http://localhost:3000/th/> or <http://localhost:3000/en/>. The root route uses the saved language or the browser language.

## Check and build

```sh
bun run check
bun run build
bun run preview
```

`src/pages/` contains the routes, `src/components/sections/` contains the landing page sections, and `src/styles/` contains the Tailwind entry point and section styles. Files in `public/` are copied to the build.

## Deploy

The [Pages workflow](.github/workflows/pages.yml) checks and builds the site after changes to the site or build configuration land on `main`. It publishes `dist/` to GitHub Pages. The custom domain comes from `public/CNAME`.

## License

The Risemart name and logo © 2026 Risemart. All rights reserved.
