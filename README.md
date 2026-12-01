# risemart.shop

The pre-launch page of Risemart. It is one static HTML file on GitHub Pages.

## Files

- `site/index.html`: the page, with its CSS inline.
- `site/assets/`, `site/favicon.*`, `site/apple-touch-icon.png`: copies from the brand kit (`risemart-shop/brand`). If the brand kit changes, copy the files again.
- `site/CNAME`: the custom domain.

## Preview

```sh
bun x serve site
```

## Deploy

A push to `main` that changes `site/` starts `.github/workflows/pages.yml`, which publishes `site/` to GitHub Pages.

## Domain

DNS for `risemart.shop` is at Spaceship.

| Host  | Type  | Value                                                                     |
| ----- | ----- | ------------------------------------------------------------------------- |
| `@`   | A     | `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` |
| `@`   | AAAA  | `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153` |
| `www` | CNAME | `risemart-shop.github.io`                                                 |

GitHub Pages redirects `www.risemart.shop` to `risemart.shop`.
