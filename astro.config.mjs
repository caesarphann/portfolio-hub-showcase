// @ts-check
import { defineConfig } from 'astro/config';

// SITE_URL is set at deploy time (Cloudflare Pages env var) once the final
// *.pages.dev address is known. It is only used for absolute link-preview URLs.
export default defineConfig({
  site: process.env.SITE_URL || 'https://example.com',
  output: 'static',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
});
