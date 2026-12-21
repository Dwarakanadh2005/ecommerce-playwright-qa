import { test, expect, products } from './fixtures/test';

test.describe('Navigation', () => {
  test('open product details and return to inventory', async ({ loggedInInventory, page }) => {
    await loggedInInventory.openProduct(products.backpack);
    await expect(page).toHaveURL(/inventory-item\.html/);
    await expect(page.locator('[data-test="inventory-item-name"]')).toHaveText(products.backpack);

    await page.locator('[data-test="back-to-products"]').click();
    await loggedInInventory.expectLoaded();
  });
});
