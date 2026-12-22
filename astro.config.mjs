import { defineConfig } from 'astro/config';
import rehypeSheets from './src/plugins/rehype-sheets.mjs';
// Site is served at https://brianscottmckinley.github.io (or the custom domain).
export default defineConfig({
  site: 'https://brianscottmckinley.com',
  markdown: { rehypePlugins: [rehypeSheets] },
});
