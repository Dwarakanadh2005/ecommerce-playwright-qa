import { test, expect, products } from './fixtures/test';

test.describe('Cart', () => {
  test('adding a product updates the badge and cart', async ({ loggedInInventory, cartPage }) => {
    await loggedInInventory.addToCart(products.backpack);
    await expect(loggedInInventory.cartBadge).toHaveText('1');

    await loggedInInventory.openCart();
    await cartPage.expectLoaded();
    await expect(cartPage.items).toHaveCount(1);
    await expect(cartPage.itemNames).toHaveText(products.backpack);
  });

  test('removing a product empties the cart', async ({ loggedInInventory, cartPage }) => {
    await loggedInInventory.addToCart(products.backpack);
    await loggedInInventory.openCart();
    await cartPage.expectLoaded();

    await cartPage.removeItem(products.backpack);
    await expect(cartPage.items).toHaveCount(0);
    await expect(loggedInInventory.cartBadge).toHaveCount(0);
  });
});
