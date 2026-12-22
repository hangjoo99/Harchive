import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

export default defineConfig({
  site: 'https://hangjoo99.github.io',
  base: '/Harchive',
  output: 'static',
  build: { format: 'file' },
  integrations: [mdx()],
});
