# risemart.shop

[![Pages](https://github.com/risemart-shop/www/actions/workflows/pages.yml/badge.svg)](https://github.com/risemart-shop/www/actions/workflows/pages.yml)

The pre-launch page of Risemart: a shopfront that opens its shutter while the beckoning cat waits for the first shops.

[🌐 risemart.shop](https://risemart.shop) · [🎨 Brand kit](https://github.com/risemart-shop/brand)

![Risemart shopfront at sunrise](./docs/preview.png#gh-light-mode-only)

![Risemart shopfront at night](./docs/preview-dark.png#gh-dark-mode-only)

## Features

- 🏪 A shopfront drawn in CSS: name board, striped awning, roller shutter and the cat behind the counter
- 🪧 The "เร็วๆ นี้" sign swings like a pendulum. The mouse pushes it, and a tap pushes it on a phone
- 🌅 Light mode is sunrise, dark mode is night with stars, a moon and the shop lights on
- 🇹🇭 Thai and English. The page starts in Thai
- 💾 The page remembers the theme and the language, and sets them before the first paint, so nothing flashes
- ♿ With reduced motion on, the shutter stays open and the sign stays still
- 📄 One HTML file with no build step and no dependencies

## Files

| Path                             | What it is                                                     |
| -------------------------------- | -------------------------------------------------------------- |
| `site/index.html`                | The page, with its CSS and JavaScript inline                   |
| `site/assets/`, `site/favicon.*` | Logo, symbol and icons, copied from the brand kit              |
| `site/CNAME`                     | The custom domain                                              |
| `docs/`                          | The two screenshots in this README. They are not deployed      |
| `.github/workflows/pages.yml`    | Publishes `site/` to GitHub Pages                              |

If the brand kit changes, copy the files from it into `site/` again.

## Preview

Run this from the repo root, then open http://localhost:3000:

```sh
bun x serve site
```

## Deploy

A push to `main` that changes `site/` starts the Pages workflow. It publishes `site/` to GitHub Pages in about 20 seconds. The CDN can keep the old page for up to 10 minutes.

## License

The Risemart name and logo © 2026 Risemart. All rights reserved.
