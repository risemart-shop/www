import sitemap from '@astrojs/sitemap';
import { fonts } from '@pyyupsk/vite-fonts/astro';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://risemart.shop',
  output: 'static',
  trailingSlash: 'always',
  vite: { plugins: [tailwindcss()] },
  i18n: {
    locales: ['th', 'en'],
    defaultLocale: 'th',
    routing: {
      prefixDefaultLocale: true,
      redirectToDefaultLocale: false,
    },
  },
  integrations: [
    fonts({
      source: 'google',
      inject: 'auto',
      display: 'swap',
      families: {
        anuphan: {
          family: 'Anuphan',
          subsets: ['thai', 'latin'],
          weights: ['variable'],
          variable: '--font-anuphan',
          fallback: ['system-ui', '-apple-system', 'sans-serif'],
          adjustFontFallback: true,
          preload: true,
        },
        jakarta: {
          family: 'Plus Jakarta Sans',
          subsets: ['latin'],
          weights: ['variable'],
          variable: '--font-jakarta',
          fallback: ['system-ui', '-apple-system', 'sans-serif'],
          adjustFontFallback: true,
          preload: true,
        },
        fahkwang: {
          family: 'Fahkwang',
          subsets: ['thai', 'latin'],
          weights: [300, 500],
          variable: '--font-fahkwang',
          fallback: ['Georgia', 'serif'],
          adjustFontFallback: true,
          preload: false,
        },
        cormorant: {
          family: 'Cormorant Garamond',
          subsets: ['latin'],
          weights: [400, 500],
          variable: '--font-cormorant',
          fallback: ['Georgia', 'serif'],
          adjustFontFallback: true,
          preload: false,
        },
        baiJamjuree: {
          family: 'Bai Jamjuree',
          subsets: ['thai', 'latin'],
          weights: [400, 500, 600],
          adjustFontFallback: false,
          preload: false,
        },
        chakraPetch: {
          family: 'Chakra Petch',
          subsets: ['thai', 'latin'],
          weights: [600, 700],
          adjustFontFallback: false,
          preload: false,
        },
        ibmPlexThai: {
          family: 'IBM Plex Sans Thai Looped',
          subsets: ['thai', 'latin'],
          weights: [400, 500],
          adjustFontFallback: false,
          preload: false,
        },
        kanit: {
          family: 'Kanit',
          subsets: ['thai', 'latin'],
          weights: [600, 700, 800],
          adjustFontFallback: false,
          preload: false,
        },
        mitr: {
          family: 'Mitr',
          subsets: ['thai', 'latin'],
          weights: [400, 500, 600],
          adjustFontFallback: false,
          preload: false,
        },
        notoSerifThai: {
          family: 'Noto Serif Thai',
          subsets: ['thai', 'latin'],
          weights: [400, 500, 600],
          adjustFontFallback: false,
          preload: false,
        },
        pridi: {
          family: 'Pridi',
          subsets: ['thai', 'latin'],
          weights: [300, 400, 500],
          adjustFontFallback: false,
          preload: false,
        },
        sriracha: {
          family: 'Sriracha',
          subsets: ['thai', 'latin'],
          weights: [400],
          adjustFontFallback: false,
          preload: false,
        },
        taviraj: {
          family: 'Taviraj',
          subsets: ['thai', 'latin'],
          weights: [400, 500],
          adjustFontFallback: false,
          preload: false,
        },
        trirong: {
          family: 'Trirong',
          subsets: ['thai', 'latin'],
          weights: [300, 400, 500],
          adjustFontFallback: false,
          preload: false,
        },
      },
    }),
    sitemap({
      filter: (page) => page !== 'https://risemart.shop/',
      i18n: {
        defaultLocale: 'th',
        locales: {
          th: 'th-TH',
          en: 'en-US',
        },
      },
    }),
  ],
});
