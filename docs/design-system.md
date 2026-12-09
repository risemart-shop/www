# Risemart landing page

Use [Risemart Brand Kit v2.1.0](https://github.com/risemart-shop/brand/releases/tag/v2.1.0) and its [brand guidelines](https://github.com/risemart-shop/brand/blob/v2.1.0/docs/brand-guidelines.md) for Risemart identity. The [Marketplace design system](https://github.com/risemart-shop/brand/blob/v2.1.0/docs/design-system.md) supplies shared color, shape and responsive foundations. Its shopping layout applies to Marketplace.

- Use the Navy Outline lockup on light surfaces and the white lockup on dark surfaces. Render the horizontal lockup at 120 px or wider. Use the exported favicon and Apple touch icon at icon sizes. Use the white cat symbol on Mist in the Pilot panel.
- Use Anuphan for Thai and Plus Jakarta Sans for English and tabular figures. The eight storefront previews use each demo shop's own colors and typography.
- Use Rise Blue for primary actions, Action Blue for light-mode links and hover, Bag Blue for dark-mode links and focus, Navy for titles and the dark canvas, and Mist for dark foreground and light brand artwork.
- Use the shared 1,440 px frame with 16 px gutters below 768 px, 24 px from 768 px and 64 px from 1,024 px. Use shared corner tokens for fields, cards and panels. Use visible control outlines on light and dark surfaces.
- Keep brand tokens in `src/styles/tokens.css` and expose utilities through `@theme inline` in `src/styles/global.css`. Use semantic classes for custom layouts and complete class names in templates. Inline custom properties carry dynamic values only.
- Check both locales and color schemes at 320, 390, 560, 640, 768, 820, 1,024, 1,280, 1,440 and 1,920 px. Verify the keyboard path, menu and theme controls, storefront demo and reduced motion.
