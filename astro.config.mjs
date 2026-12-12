import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.inmotiondigital.agency',
  trailingSlash: 'ignore',
  // Inline the small stylesheets so they don't block the first paint.
  build: { inlineStylesheets: 'always' },
  integrations: [
    sitemap({ filter: (page) => !/\/404\/?$/.test(page) }),
  ],
  redirects: { '/gyms': '/', '/work/nectra': '/work', '/about': '/#about',
    '/work/babyboo': '/work', '/apply-us': '/book',
    '/work/harlan': '/work', '/apply': '/book' },
});
