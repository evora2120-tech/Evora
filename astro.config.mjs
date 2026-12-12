import { defineConfig } from 'astro/config';

// Hosted on Cloudflare Pages: https://evora-picks.pages.dev/
// With a custom domain later: change `site` to it (keep `base` as '/').
export default defineConfig({
  site: 'https://evora-picks.pages.dev',
  base: '/',
  trailingSlash: 'always',
});
