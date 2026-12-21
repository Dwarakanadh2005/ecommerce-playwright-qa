import { test, expect, products, checkoutInfo } from './fixtures/test';

test.describe('Checkout', () => {
  test('completes a full purchase journey', async ({ loggedInInventory, cartPage, checkoutPage }) => {
    await loggedInInventory.addToCart(products.backpack);
    await loggedInInventory.openCart();
    await cartPage.expectLoaded();
    await cartPage.checkout();

    await expect(checkoutPage.page).toHaveURL(/checkout-step-one\.html/);
    await checkoutPage.fillInfo(checkoutInfo);
    await checkoutPage.finish();
    await checkoutPage.expectOrderComplete();
  });

  test('missing first name shows a validation error', async ({ loggedInInventory, cartPage, checkoutPage }) => {
    await loggedInInventory.addToCart(products.backpack);
    await loggedInInventory.openCart();
    await cartPage.checkout();

    await checkoutPage.lastName.fill(checkoutInfo.lastName);
    await checkoutPage.postalCode.fill(checkoutInfo.postalCode);
    await checkoutPage.continueButton.click();
    await expect(checkoutPage.error).toContainText('First Name is required');
  });
});
