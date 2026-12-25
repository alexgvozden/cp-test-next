import { spawn, type ChildProcess } from 'node:child_process';
import { test, expect } from 'playwright/test';

const PORT = 3123;
const URL = `http://localhost:${PORT}/cp-test-next/recipes/herb-butter/`;

let server: ChildProcess | undefined;

test.beforeAll(async () => {
  server = spawn('pnpm', ['exec', 'next', 'dev', '--port', String(PORT)], {
    cwd: process.cwd(),
    stdio: 'ignore',
  });

  const deadline = Date.now() + 45000;
  while (Date.now() < deadline) {
    try {
      const response = await fetch(URL);
      if (response.ok) {
        return;
      }
    } catch {
      // The dev server is still starting.
    }
    await new Promise((resolve) => setTimeout(resolve, 500));
  }
  throw new Error('The dev server did not start in time.');
});

test.afterAll(() => {
  server?.kill();
});

test('herb butter starts cooking without an error', async ({ page }) => {
  const pageErrors: string[] = [];
  page.on('pageerror', (error) => pageErrors.push(error.message));

  await page.goto(URL, { waitUntil: 'load' });
  await page.getByRole('button', { name: 'Start cooking' }).click();

  await expect(page.locator('.cooking-steps')).toBeVisible();
  await expect(page.locator('.cooking-steps li')).toHaveCount(3);
  expect(pageErrors).toEqual([]);
});
