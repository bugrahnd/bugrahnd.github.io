import {defineConfig} from 'astro/config';

// Static output: the same dist/ works on GitHub Pages and Cloudflare Pages.
export default defineConfig({
  site: 'https://bugrahnd.com.tr',
  output: 'static',
  trailingSlash: 'ignore',
  build: {
    // Inline the (small) stylesheet so the first paint has no render-blocking request.
    inlineStylesheets: 'always',
  },
});
