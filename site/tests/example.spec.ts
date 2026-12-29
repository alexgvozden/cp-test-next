import { expect, test } from 'playwright/test';

test('herb butter has no start cooking button', async ({ page }) => {
  await page.goto('/cp-test-next/recipes/herb-butter/');
  await expect(page.getByRole('heading', { name: 'Herb butter' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Start cooking' })).toHaveCount(0);
  await expect(page.getByText('This recipe has no cooking steps yet.')).toBeVisible();
});

test('recipes with steps still start cooking', async ({ page }) => {
  await page.goto('/cp-test-next/recipes/lemon-pasta/');
  await page.getByRole('button', { name: 'Start cooking' }).click();
  await expect(page.getByText('Cooking Lemon pasta')).toBeVisible();
  await expect(page.locator('.cooking-steps li')).toHaveCount(4);
});

test('ingredients without an amount can be scaled alongside the rest', async ({ page }) => {
  await page.goto('/cp-test-next/recipes/lemon-pasta/');
  await page.getByRole('button', { name: 'Cook for twice as many' }).click();
  await expect(page.getByText('400 g spaghetti')).toBeVisible();
  await expect(page.getByText('Black pepper')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Start cooking' })).toBeVisible();
});
