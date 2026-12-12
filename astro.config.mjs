// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import mdx from '@astrojs/mdx';

// Fonts are self-hosted from the @fontsource packages in node_modules (no
// Google Fonts or CDN requests, so the build works offline). Astro serves the
// latin files from the site itself and generates size-adjusted fallbacks so
// the swap doesn't shift the layout.

// https://astro.build/config
export default defineConfig({
  // Required for canonical URLs, the sitemap, and absolute JSON-LD @ids.
  site: 'https://frontiermfg.ca',
  // MDX for Learn articles and case studies (plain .md works without it).
  integrations: [mdx()],
  fonts: [
    // Everything but the wordmark: Chivo Mono, one variable file (400, 500, 800).
    { provider: fontProviders.local(), name: 'Chivo Mono', cssVariable: '--font-chivo-mono', fallbacks: ['ui-monospace', 'monospace'],
      options: { variants: [{ weight: '100 900', style: 'normal',
        src: ['@fontsource-variable/chivo-mono/files/chivo-mono-latin-wght-normal.woff2'] }] } },
    // The wordmark only (the brand): Archivo's semi-expanded heavy cut.
    { provider: fontProviders.local(), name: 'Archivo', cssVariable: '--font-archivo', fallbacks: ['Arial', 'sans-serif'],
      options: { variants: [{ weight: '100 900', stretch: '62% 125%', style: 'normal',
        src: ['@fontsource-variable/archivo/files/archivo-latin-standard-normal.woff2'] }] } },
  ],
  vite: {
    plugins: [tailwindcss()]
  }
});
