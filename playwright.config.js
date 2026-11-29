import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests', // Only look in the e2e folder
  webServer: {
    command: 'npm run start',
    url: 'http://localhost:8080',
    timeout: 120 * 1000,
    reuseExistingServer: !process.env.CI,
  },
  use: {
    baseURL: 'http://localhost:8080/',
  },
});