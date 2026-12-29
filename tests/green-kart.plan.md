# GreenKart Storefront and Checkout Test Plan

## Application Overview

Functional coverage for GreenKart's grocery catalog at https://rahulshettyacademy.com/seleniumPractise/#/, including product search and quantities, cart totals, checkout and promotion feedback, country/terms submission, and the Top Deals offers table. The linked seed spec is used to set up the browser page; each scenario should otherwise start from a fresh browser context and empty cart. External promotional/event and flight-booking destinations are outside this plan.

## Test Scenarios

### 1. Storefront and Cart

**Seed:** `tests/seed.spec.ts`

#### 1.1. Browse catalog and search for a matching product

**File:** `tests/green-kart/catalog.spec.ts`

**Steps:**
  1. Start with a fresh browser context and navigate to https://rahulshettyacademy.com/seleniumPractise/#/.
    - expect: The GreenKart storefront loads with a product catalog, product prices, quantity controls, search field, and cart summary showing zero items and zero price.
  2. Enter 'mango' in the 'Search for Vegetables and Fruits' field.
    - expect: The catalog filters to the Mango product; unrelated product cards are not displayed.
  3. Clear the search field.
    - expect: The full catalog is restored without changing the cart.

#### 1.2. Handle a product search with no matching results

**File:** `tests/green-kart/search-empty.spec.ts`

**Steps:**
  1. Start with a fresh browser context on the storefront.
    - expect: The product catalog is visible and the cart is empty.
  2. Search for a string that cannot match any product, such as 'no-such-product'.
    - expect: No product cards are shown and the page provides an understandable no-results state; no item is added to the cart.
  3. Clear the search field.
    - expect: The full product list returns.

#### 1.3. Update product quantity and verify cart calculations

**File:** `tests/green-kart/quantity-cart.spec.ts`

**Steps:**
  1. Start from a fresh storefront with an empty cart.
    - expect: The selected product quantity starts at 1.
  2. Increase the Brocolli quantity once, then decrease it twice.
    - expect: The quantity increments to 2 and cannot be decreased below 1.
  3. Set Brocolli quantity to 2 and add it to the cart. Add one other product at quantity 1.
    - expect: Both selected products appear in the cart summary with the correct quantities. The displayed line totals and cart total equal the sum of quantity multiplied by each displayed unit price.
  4. Open the cart dropdown and proceed to checkout.
    - expect: The cart review lists the selected products and quantities, and the total matches the storefront cart summary.

#### 1.4. Display an empty cart without allowing an empty order

**File:** `tests/green-kart/empty-cart.spec.ts`

**Steps:**
  1. Start with a fresh browser context and navigate directly to the cart route or open the cart without adding products.
    - expect: An empty-cart message is shown and no product rows are listed.
  2. Attempt to continue to checkout or place an order, if those controls are available.
    - expect: The app does not report a successful order with no products; empty-cart totals are not presented as a valid purchasable order.

### 2. Checkout

**Seed:** `tests/seed.spec.ts`

#### 2.1. Reject an invalid promotion code without changing the order total

**File:** `tests/green-kart/promo-code.spec.ts`

**Steps:**
  1. Start with an empty cart, add Brocolli, and open the cart review using 'PROCEED TO CHECKOUT'.
    - expect: The cart review contains Brocolli and its correct line total.
  2. Enter 'NOT-A-VALID-CODE' in 'Enter promo code' and click 'Apply'.
    - expect: An invalid-code message is displayed. The discount remains 0% and the total after discount remains equal to the pre-discount total.
  3. Clear the promo field and click 'Apply' with it blank.
    - expect: The order total remains unchanged and the app does not apply an unintended discount or display a success state.

#### 2.2. Prevent order submission without country and terms acceptance

**File:** `tests/green-kart/country-validation.spec.ts`

**Steps:**
  1. Start with a fresh cart containing one product, open the cart review, and click 'Place Order'.
    - expect: The country step displays a country selector, an unchecked Terms & Conditions checkbox, and a 'Proceed' button.
  2. Click 'Proceed' without selecting a country or accepting the terms.
    - expect: The order is not submitted; the country step remains available and no successful-order confirmation is shown.

#### 2.3. Complete checkout after selecting a country and accepting terms

**File:** `tests/green-kart/place-order.spec.ts`

**Steps:**
  1. Start with an empty cart, add a product, open the cart review, and click 'Place Order'.
    - expect: The country step is displayed.
  2. Select India, check the Terms & Conditions checkbox, and click 'Proceed'.
    - expect: A successful order confirmation is shown, including the message that the order was placed successfully and a link back Home.

### 3. Top Deals Offers

**Seed:** `tests/seed.spec.ts`

#### 3.1. Search, sort, and paginate the offers table

**File:** `tests/green-kart/offers-table.spec.ts`

**Steps:**
  1. Navigate to https://rahulshettyacademy.com/seleniumPractise/#/offers in a fresh browser context.
    - expect: The offers table is displayed with product name, price, and discount price columns. Page size defaults to 5 and pagination controls are available.
  2. Click the product-name column header twice.
    - expect: The table sort indicator and row order toggle between ascending and descending by name.
  3. Change page size to 10, then navigate to the next page when available.
    - expect: The selected page size is reflected in the displayed rows and pagination moves to the next page without duplicating or losing the table structure.
  4. Search for a product known to appear in the offers table, such as 'Tomato'.
    - expect: Only matching offers are displayed.

#### 3.2. Show an empty result for an unmatched offers search

**File:** `tests/green-kart/offers-no-results.spec.ts`

**Steps:**
  1. Navigate to the offers page in a fresh browser context.
    - expect: The offers table loads with its default page size and first page.
  2. Enter 'no-such-product' in the offers 'Search' field.
    - expect: The table displays a 'No data' row and does not show unrelated offers.
  3. Clear the offers search.
    - expect: The offers rows are restored and table pagination/sorting remains usable.
