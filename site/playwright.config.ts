import { defineConfig } from 'playwright/test';

export default defineConfig({
  testDir: './tests',
  use: {
    baseURL: 'http://127.0.0.1:3000/cp-test-next',
  },
  webServer: {
    command: 'pnpm build && pnpm start',
    url: 'http://127.0.0.1:3000/cp-test-next/',
    reuseExistingServer: true,
    timeout: 120_000,
  },
});
