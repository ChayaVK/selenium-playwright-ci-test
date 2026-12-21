import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  // #region runner
  testDir: './tests',
  timeout: 30_000,                 // one test may take up to 30 seconds
  expect: { timeout: 5_000 },      // each expect keeps retrying for up to 5 seconds
  fullyParallel: true,             // also run tests inside a file in parallel
  retries: process.env.CI ? 2 : 0,   // retry failed tests twice on CI
  reporter: [['list'], ['html', { open: 'never' }]],
  // #endregion
  // #region use
  use: {
    baseURL: 'http://localhost:3000',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },
  // #endregion
  webServer: {
    command: 'npm start',
    cwd: '../qamadeeasy-shop',
    url: 'http://localhost:3000/api/health',
    reuseExistingServer: true,
  },
  // #region projects
  projects: [
    // 1. logs in once and saves the session
    { name: 'setup', testMatch: /.*\.setup\.ts/ },
    // 2. normal tests, each starts logged out
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
      testIgnore: /.*\.loggedin\.spec\.ts/,
    },
    // 3. tests that start already logged in, using the saved session
    {
      name: 'logged-in',
      testMatch: /.*\.loggedin\.spec\.ts/,
      use: {
        ...devices['Desktop Chrome'],
        storageState: 'playwright/.auth/customer.json',
      },
      dependencies: ['setup'],
    },
  ],
  // #endregion
});
