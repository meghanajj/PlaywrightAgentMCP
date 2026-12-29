import { test, expect } from '@playwright/test';

// spec: tests/green-kart.plan.md
// seed: tests/seed.spec.ts

test.describe('Storefront and Cart', () => {
  test('Browse catalog and search for a matching product', async ({ page }) => {
    // 1. Start with a fresh browser context and navigate to the GreenKart storefront.
    await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/');
    await expect(page.getByRole('heading', { name: 'Brocolli - 1 Kg' })).toBeVisible();
    await expect(page.getByRole('searchbox', { name: 'Search for Vegetables and' })).toBeVisible();

    // 2. Enter 'mango' in the product search field.
    const search = page.getByRole('searchbox', { name: 'Search for Vegetables and Fruits' });
    await search.fill('mango');
    await expect(page.getByRole('heading', { name: 'Mango - 1 Kg' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Brocolli - 1 Kg' })).toHaveCount(0);

    // 3. Clear the search field.
    await search.fill('');
    await expect(page.getByRole('heading', { name: 'Brocolli - 1 Kg' })).toBeVisible();
  });
});
