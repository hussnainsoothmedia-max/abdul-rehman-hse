// @ts-check
// Abdul Rehman, HSE Officer portfolio + field notes blog.
// Runs from the parent folder's node_modules:
//   npx astro dev --root abdul-rehman-hse --port 4332
//   npx astro build --root abdul-rehman-hse
//
// Set the real domain once it is known: SITE_URL=https://example.com npx astro build ...
// (or replace the fallback below). With a site set, pages get canonical URLs,
// absolute Open Graph images and a sitemap.
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const site = process.env.SITE_URL || undefined;

export default defineConfig({
  site,
  integrations: site ? [sitemap()] : [],
  server: { port: 4332 },
  devToolbar: { enabled: false },
  // keep straight quotes and apostrophes as written (no auto curly quotes)
  markdown: { smartypants: false },
});
