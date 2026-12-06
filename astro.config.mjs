// @ts-check
import { defineConfig } from 'astro/config';

// GitHub Pages project site: https://akystuk.github.io/versalo/
export default defineConfig({
  site: 'https://akystuk.github.io',
  base: '/versalo',
  build: {
    // All CSS inline in <head>: no render-blocking stylesheet request.
    inlineStylesheets: 'always',
  },
  vite: {
    build: {
      // Inlines the 13 KB display font (Space Grotesk) as a data-URI; Inter (48 KB) stays a hashed file.
      assetsInlineLimit: 16 * 1024,
    },
  },
});
