const { defineConfig, devices } = require("@playwright/test");

module.exports = defineConfig({
  testDir: './tests',

  fullyParallel: true,

  forbidOnly: !!process.env.CI,

  retries: process.env.CI ? 2 : 0,

  workers: process.env.CI ? 1 : undefined,

  reporter: [
    ['html'],
    // ['allure-playwright', {
    //   details: true,
    //   outputDir: 'allure-results',
    //   suiteTitle: false
    // }],
    // ['list']
  ],

  timeout: 300000,
  expect: { timeout: 30000 },

  use: {
    actionTimeout: 30_000,
    navigationTimeout: 30_000,
    testIdAttribute: "data-testid",  // Playwright default is "data-testid"
    headless: true,
    viewport: { width: 768, height: 1000 },
    baseURL: '',
    trace: "on-first-retry",
    colorScheme: 'dark',
    ignoreHTTPSErrors: true,
    video: "on",
    screenshot: { mode: "only-on-failure", fullPage: true, omitBackground: false },
    launchOptions: {
      args: ['--no-sandbox', '--disable-setuid-sandbox'],
    },
  },

  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        launchOptions: {
          slowMo: 800,
        },
        // viewport: { width: 768, height: 1000 },
      },
    },
  ],
});