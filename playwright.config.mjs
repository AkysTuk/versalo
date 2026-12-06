import { defineConfig } from '@playwright/test';

const LOCAL = 'http://127.0.0.1:4321/versalo/'; // scripts/serve-dist.mjs serves dist/ under the same base path as GitHub Pages
const BASE_URL = process.env.BASE_URL || LOCAL; // BASE_URL=https://akystuk.github.io/versalo/ → test the live site

export default defineConfig({
  testDir: 'tests',
  reporter: process.env.CI ? 'github' : 'list',
  use: { baseURL: BASE_URL },
  webServer: process.env.BASE_URL ? undefined : {
    command: 'npm run serve', // `npm test` builds dist/ first
    url: LOCAL,
    reuseExistingServer: !process.env.CI,
  },
  projects: [
    { name: 'desktop', use: { browserName: 'chromium', viewport: { width: 1280, height: 800 } } },
    { name: 'mobile', use: { browserName: 'chromium', viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true } },
  ],
});
