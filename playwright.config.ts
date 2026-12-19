import { defineConfig, devices } from '@playwright/test';
import { PASSWORD_HASH, UNLOCK_KEY } from './src/data/sprawdzone';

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
    // Testy widzą też lekcje w trakcie sprawdzania. Samą zasłonę sprawdza e2e/blokada.e2e.ts.
    storageState: { cookies: [], origins: [{ origin: new URL(address).origin, localStorage: [{ name: UNLOCK_KEY, value: PASSWORD_HASH }] }] },
    actionTimeout: 5000,
    screenshot: 'only-on-failure',
  },
  webServer: {
    command: 'npm run build && npm run preview -- --port 4325',
    url: address,
    timeout: 120_000,
  },
});
