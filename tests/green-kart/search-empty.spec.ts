import { test, expect } from '@playwright/test';

// spec: tests/green-kart.plan.md
// seed: tests/seed.spec.ts

test.describe('Storefront and Cart', () => {
  test('Handle a product search with no matching results', async ({ page }) => {
    // 1. Start on the GreenKart storefront in a fresh browser context.
    await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/');
    await expect(page.getByRole('heading', { name: 'Brocolli - 1 Kg' })).toBeVisible();

    // 2. Search for a product name that cannot match any catalog item.
    const search = page.getByRole('searchbox', { name: 'Search for Vegetables and Fruits' });
    await search.fill('no-such-product');
    await expect(page.getByRole('heading', { name: 'Sorry, no products matched' })).toBeVisible();

    // 3. Clear the search field to restore the product list.
    await search.fill('');
    await expect(page.getByRole('heading', { name: 'Brocolli - 1 Kg' })).toBeVisible();
  });
});
