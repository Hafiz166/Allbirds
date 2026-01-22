// @ts-check
import { defineConfig } from '@playwright/test';

export default defineConfig({
  reporter: [['html', { outputFolder: 'playwright-report', open: 'never' }]],

  testDir: './tests',

  // Maximum time one test can run
  timeout: 0,

  // Retries if a test fails
  retries: 0,

  use: {
    headless: false, // Set to true to run in headless mode
    viewport: { width: 1280, height: 720 },

    // ⚙️ Global timeouts (acts like implicit waits)
    actionTimeout: 40 * 1000,           // 30s max wait for any click, fill, etc.
    navigationTimeout: 30 * 1000,       // 30s max wait for page navigation

    // Optional: Uncomment if you want debugging support
    screenshot: 'only-on-failure',
    video: 'on',
  },
});
