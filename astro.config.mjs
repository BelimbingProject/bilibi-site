import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://bilibi.app',
  // Caddy only allows same-origin stylesheets, even for small pages.
  build: { inlineStylesheets: 'never' },
  trailingSlash: 'never',
});
