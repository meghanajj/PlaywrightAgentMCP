import { test, expect } from '@playwright/test';

// spec: tests/green-kart.plan.md
// seed: tests/seed.spec.ts

test.describe('Storefront and Cart', () => {
  test('Display an empty cart without allowing an empty order', async ({ page }) => {
    // 1. Open the cart directly in a fresh browser context without adding products.
    await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/cart');
    await expect(page.getByRole('heading', { name: 'Brocolli - 1 Kg' })).toBeVisible();
    await page.getByRole('link', { name: 'Cart' }).click();

    // 2. Attempt to continue to checkout or place an order, if those controls are available.
    const checkout = page.getByRole('button', { name: 'PROCEED TO CHECKOUT' });
    await expect(checkout).toHaveClass(/disabled/);
    await checkout.click();
    await expect(page).toHaveURL(/#\/$/);
    await expect(page.getByText(/Thank you, your order has been placed successfully/)).toHaveCount(0);
  });
});
