import { test, expect } from '@playwright/test';

// spec: tests/green-kart.plan.md
// seed: tests/seed.spec.ts

test.describe('Storefront and Cart', () => {
  test('Update product quantity and verify cart calculations', async ({ page }) => {
    // 1. Start from a fresh storefront with an empty cart.
    await page.goto('https://rahulshettyacademy.com/seleniumPractise/#/');
    const brocolli = page.getByRole('heading', { name: 'Brocolli - 1 Kg' }).locator('..');
    const cauliflower = page.getByRole('heading', { name: 'Cauliflower - 1 Kg' }).locator('..');
    await expect(brocolli.getByRole('heading', { name: 'Brocolli - 1 Kg' })).toBeVisible();
    const quantity = brocolli.getByRole('spinbutton');
    await expect(quantity).toHaveValue('1');

    // 2. Increase the Brocolli quantity once, then decrease it twice.
    const increase = brocolli.getByRole('link', { name: '+', exact: true });
    const decrease = brocolli.getByRole('link', { name: '–', exact: true });
    await increase.click();
    await expect(quantity).toHaveValue('2');
    await decrease.click();
    await decrease.click();
    await expect(quantity).toHaveValue('1');

    // 3. Set Brocolli quantity to 2 and add it to the cart. Add one other product at quantity 1.
    await increase.click();
    await brocolli.getByRole('button', { name: 'ADD TO CART' }).click();
    const cauliflowerQuantity = cauliflower.getByRole('spinbutton');
    await cauliflowerQuantity.fill('1');
    await expect(cauliflowerQuantity).toHaveValue('1');
    await cauliflower.getByRole('button', { name: 'ADD TO CART' }).click();

    // 4. Open the cart dropdown and proceed to checkout.
    await page.getByRole('link', { name: 'Cart' }).click();
    await page.getByRole('button', { name: 'PROCEED TO CHECKOUT' }).click();
    const brocolliRow = page.getByRole('row').filter({ hasText: 'Brocolli - 1 Kg' });
    const cauliflowerRow = page.getByRole('row').filter({ hasText: 'Cauliflower - 1 Kg' });
    await expect(brocolliRow.getByRole('cell').nth(2)).toHaveText('2');
    await expect(brocolliRow.getByRole('cell').nth(4)).toHaveText('240');
    await expect(cauliflowerRow.getByRole('cell').nth(2)).toHaveText('1');
    await expect(cauliflowerRow.getByRole('cell').nth(4)).toHaveText('60');
    await expect(page.getByText('300', { exact: true }).first()).toBeVisible();
  });
});
