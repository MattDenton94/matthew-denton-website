import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.inmotiondigital.agency',
  trailingSlash: 'ignore',
  redirects: { '/gyms': '/', '/work/nectra': '/work', '/services': '/#services', '/about': '/#about',
    '/work/babyboo': '/work', '/apply-us': '/book' },
});
