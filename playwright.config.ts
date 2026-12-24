import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  timeout: 30 * 1000,   //30000 ms(30 secs)
  testDir: './tests',
  fullyParallel: true,
  //retries: process.env.CI ? 2 : 0,
  retries:1,
  //workers: process.env.CI ? 1 : undefined,
  workers: 1,

  reporter: [
    ['html'],
    ['allure-playwright', { resultsDir: 'allure-results' }],
    //['dot'],
    ['list']
  ],

  use: {
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    //headless: false,
    viewport: { width: 1280, height: 720 }, // Set default viewport size for consistency
    ignoreHTTPSErrors: true, // Ignore SSL errors if necessary
    permissions: ['geolocation'], // Set necessary permissions for geolocation-based tests
  },

  //grep: /@master/,

  projects: [
   {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    /*{
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },

    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    } */
  ],
  /*
scripts: { 
"test:api": "playwright test --grep @api", 
"test:web": "playwright test --grep @web",
 "test:master": "playwright test --grep @master", 
 "test:sanity": "playwright test --grep @sanity", 
 "test:regression": "playwright test --grep @regression",
 "test:e2e": "playwright test --grep @e2e",
 "test:datadriven": "playwright test --grep @datadriven", 
 "test:master:headed": "playwright test --grep @sanity --headed",
 "test:sanity:debug": "playwright test --grep @sanity --debug"
 }
*/

});
