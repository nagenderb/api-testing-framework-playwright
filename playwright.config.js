
import { defineConfig } from '@playwright/test';
import environmentConfig from './config/environment';
export default defineConfig({
  testDir: './tests',

  fullyParallel: true,

  forbidOnly: Boolean(process.env.CI),

  retries: process.env.CI ? 2 : 0,

  workers: process.env.CI ? 2 : undefined,

  reporter: [
    ['list'],
    ['html', { open: 'never' }]
  ],

  use: {
    baseURL: environmentConfig.baseURL,
    extraHTTPHeaders: {
      'Accept': 'application/json'
    },
  },
});
