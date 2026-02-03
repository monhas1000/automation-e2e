import { test, expect } from '../src/fixtures/saucedemo-fixtures';
import { TestUsers, Products, ProductNames, PageTitles, URLPatterns } from '../src/data/general-data';
import { sortArrayAscending, sortArrayDescending, sortNumbersAscending, sortNumbersDescending } from '../src/utils/helpers';

test.describe('Products Page Tests', () => {
  test.beforeEach(async ({ loginPage, page }) => {
    await loginPage.goto();
    await loginPage.login(TestUsers.standardUser.username, TestUsers.standardUser.password);
    await page.waitForURL(URLPatterns.inventory);
  });

  test('Should display products page with all 6 products', { tag: ['@products', '@regression', '@smoke'] }, async ({ productsPage }) => {
    expect(await productsPage.isProductsPageDisplayed()).toBeTruthy();
    expect(await productsPage.getPageTitle()).toBe(PageTitles.products);
    expect(await productsPage.getProductCount()).toBe(6);
    const names = await productsPage.getAllProductNames();
    for (const productName of ProductNames) {
      expect(names).toContain(productName);
    }
  });

  test('Should navigate to product detail page and back', { tag: ['@products', '@regression'] }, async ({ productsPage, productDetailPage }) => {
    await productsPage.clickProductByName(Products.backpack.name);
    expect(await productDetailPage.isProductDetailPageDisplayed()).toBeTruthy();
    expect(await productDetailPage.getProductName()).toBe(Products.backpack.name);
    expect(await productDetailPage.getProductPrice()).toBe(Products.backpack.price);
    await productDetailPage.goBackToProducts();
    expect(await productsPage.isProductsPageDisplayed()).toBeTruthy();
  });

  test('Should sort products by name and price', { tag: ['@products', '@regression'] }, async ({ productsPage }) => {
    // Sort by name A-Z
    await productsPage.sortBy('az');
    let names = await productsPage.getAllProductNames();
    expect(names).toEqual(sortArrayAscending(names));

    // Sort by name Z-A
    await productsPage.sortBy('za');
    names = await productsPage.getAllProductNames();
    expect(names).toEqual(sortArrayDescending(names));

    // Sort by price low-high
    await productsPage.sortBy('lohi');
    let prices = await productsPage.getAllProductPrices();
    expect(prices).toEqual(sortNumbersAscending(prices));

    // Sort by price high-low
    await productsPage.sortBy('hilo');
    prices = await productsPage.getAllProductPrices();
    expect(prices).toEqual(sortNumbersDescending(prices));
  });

  test('Should toggle Add to Cart and Remove buttons', { tag: ['@products', '@regression', '@smoke'] }, async ({ productsPage }) => {
    expect(await productsPage.isAddToCartButtonVisible(Products.backpack.name)).toBeTruthy();
    await productsPage.addProductToCartByName(Products.backpack.name);
    expect(await productsPage.isRemoveButtonVisible(Products.backpack.name)).toBeTruthy();
    await productsPage.removeProductFromCartByName(Products.backpack.name);
    expect(await productsPage.isAddToCartButtonVisible(Products.backpack.name)).toBeTruthy();
  });

});
