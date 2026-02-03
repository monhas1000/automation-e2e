import { test, expect } from '../src/fixtures/saucedemo-fixtures';
import { TestUsers, Products, PageTitles, URLPatterns } from '../src/data/general-data';

test.describe('Cart Tests', () => {
  test.beforeEach(async ({ loginPage, page }) => {
    await loginPage.goto();
    await loginPage.login(TestUsers.standardUser.username, TestUsers.standardUser.password);
    await page.waitForURL(URLPatterns.inventory);
  });

  test('Should display empty cart page correctly', { tag: ['@cart', '@regression'] }, async ({ productsPage, cartPage }) => {
    await productsPage.goToCart();
    expect(await cartPage.isCartPageDisplayed()).toBeTruthy();
    expect(await cartPage.getPageTitle()).toBe(PageTitles.cart);
    expect(await cartPage.isCartEmpty()).toBeTruthy();
  });

  test('Should add single item to cart with correct details', { tag: ['@cart', '@regression', '@smoke'] }, async ({ productsPage, cartPage }) => {
    await productsPage.addProductToCartByName(Products.backpack.name);
    await productsPage.goToCart();
    expect(await cartPage.getCartItemCount()).toBe(1);
    expect(await cartPage.getCartItemNames()).toContain(Products.backpack.name);
    expect(await cartPage.getCartItemPrices()).toContain(Products.backpack.price);
    expect(await cartPage.getItemQuantity(Products.backpack.name)).toBe('1');
  });

  test('Should remove item from cart', { tag: ['@cart', '@regression', '@smoke'] }, async ({ productsPage, cartPage }) => {
    await productsPage.addProductToCartByName(Products.backpack.name);
    await productsPage.goToCart();
    await cartPage.removeItemByName(Products.backpack.name);
    expect(await cartPage.isCartEmpty()).toBeTruthy();
  });

  test('Should navigate between cart and products', { tag: ['@cart', '@regression'] }, async ({ productsPage, cartPage, page }) => {
    await productsPage.goToCart();
    await expect(page).toHaveURL(URLPatterns.cart);
    await cartPage.continueShopping();
    await expect(page).toHaveURL(URLPatterns.inventory);
  });

  test('Should proceed to checkout from cart', { tag: ['@cart', '@regression'] }, async ({ productsPage, cartPage, page }) => {
    await productsPage.addProductToCartByName(Products.backpack.name);
    await productsPage.goToCart();
    await cartPage.proceedToCheckout();
    await expect(page).toHaveURL(URLPatterns.checkoutStepOne);
  });

});
