import { test, expect } from '../src/fixtures/saucedemo-fixtures';
import { TestUsers, URLs, Products, URLPatterns } from '../src/data/general-data';

test.describe('Burger Menu Tests', () => {
  test.beforeEach(async ({ loginPage, page }) => {
    await loginPage.goto();
    await loginPage.login(TestUsers.standardUser.username, TestUsers.standardUser.password);
    await page.waitForURL(URLPatterns.inventory);
  });

  test('Should open and close burger menu', { tag: ['@menu', '@regression', '@smoke'] }, async ({ burgerMenu }) => {
    await burgerMenu.openMenu();
    expect(await burgerMenu.isMenuOpen()).toBeTruthy();
    
    await burgerMenu.closeMenu();
    await expect(async () => {
      expect(await burgerMenu.isMenuClosed()).toBeTruthy();
    }).toPass({ timeout: 5000 });
  });

  test('Should navigate to products page via All Items link', { tag: ['@menu', '@regression'] }, async ({ productsPage, burgerMenu, page }) => {
    await productsPage.goToCart();
    await burgerMenu.openMenu();
    await burgerMenu.clickAllItems();
    await expect(page).toHaveURL(URLPatterns.inventory);
  });

  test('Should logout successfully', { tag: ['@menu', '@regression', '@smoke'] }, async ({ burgerMenu, loginPage, page }) => {
    await burgerMenu.openMenu();
    await burgerMenu.clickLogout();
    await expect(page).toHaveURL(URLs.base);
    expect(await loginPage.isLoginPageDisplayed()).toBeTruthy();
  });

  test('Should reset cart when clicking reset app state', { tag: ['@menu', '@regression'] }, async ({ productsPage, burgerMenu, page }) => {
    await productsPage.addProductToCartByName(Products.backpack.name);
    await productsPage.addProductToCartByName(Products.bikeLight.name);
    expect(await productsPage.getCartItemCount()).toBe(2);

    await burgerMenu.openMenu();
    await burgerMenu.clickResetAppState();
    await burgerMenu.closeMenu();
    
    await page.reload();
    expect(await productsPage.getCartItemCount()).toBe(0);
  });

});
