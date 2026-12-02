import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

const EXCLUDED_SITEMAP_PATHS = [
  '/404',
  '/landing-v2',
  '/landing-v3',
  '/locations/',
  '/compare/',
];

// https://astro.build/config
export default defineConfig({
  site: 'https://pandoraiptv-nl.com',
  output: 'static',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      filter: (page) => !EXCLUDED_SITEMAP_PATHS.some((path) => page.includes(path)),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
