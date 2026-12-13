import { defineConfig, devices } from '@playwright/test';

/** Testy klikające: otwierają zbudowaną stronę w prawdziwej przeglądarce. Port inny niż `npm run dev`. */
const address = 'http://localhost:4325/zalapmatme/';

export default defineConfig({
  testDir: 'e2e',
  testMatch: '*.e2e.ts',
  fullyParallel: true,
  reporter: 'list',
  expect: { timeout: 3000 },
  use: {
    ...devices['Desktop Chrome'],
    channel: 'chromium',
    baseURL: address,
    actionTimeout: 5000,
    screenshot: 'only-on-failure',
  },
  webServer: {
    command: 'npm run build && npm run preview -- --port 4325',
    url: address,
    timeout: 120_000,
  },
});
