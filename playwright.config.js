import { defineConfig } from '@playwright/test';
export default defineConfig({
  testDir: './tests',
  workers: 2,
  timeout: 65000,
  expect: { timeout: 10000 },
  use: {
    baseURL: process.env.SITE_URL || 'http://127.0.0.1:4173/',
    channel: 'chrome',
    launchOptions: { args: ['--enable-unsafe-swiftshader'] },
    reducedMotion: 'reduce',
    viewport: { width: 1440, height: 900 },
  },
  webServer: process.env.SITE_URL
    ? undefined
    : {
        command: 'npm run preview -- --host 127.0.0.1 --port 4173',
        url: 'http://127.0.0.1:4173/',
        reuseExistingServer: true,
      },
});
