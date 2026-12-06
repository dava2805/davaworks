// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://davaworks.com',
  trailingSlash: 'always',
  vite: {
    plugins: [tailwindcss()]
  },
  // Music pages are hidden for now, so keep them out of the sitemap
  integrations: [sitemap({ filter: (page) => !page.includes('/music/') })]
});