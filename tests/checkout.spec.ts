import { test, expect } from '../src/fixtures/saucedemo-fixtures';
import { TestUsers, Products, CheckoutData, ErrorMessages, PageTitles, URLPatterns } from '../src/data/general-data';
import { parsePrice } from '../src/utils/helpers';

test.describe('Checkout Tests', () => {
  test.beforeEach(async ({ loginPage, productsPage, page }) => {
    await loginPage.goto();
    await loginPage.login(TestUsers.standardUser.username, TestUsers.standardUser.password);
    await page.waitForURL(URLPatterns.inventory);
    await productsPage.addProductToCartByName(Products.backpack.name);
    await productsPage.goToCart();
  });

  test('Should display checkout step one page', { tag: ['@checkout', '@regression'] }, async ({ cartPage, checkoutStepOnePage }) => {
    await cartPage.proceedToCheckout();
    expect(await checkoutStepOnePage.isCheckoutStepOneDisplayed()).toBeTruthy();
    expect(await checkoutStepOnePage.getPageTitle()).toBe(PageTitles.checkoutStepOne);
  });

  test('Should validate required fields on checkout', { tag: ['@checkout', '@regression'] }, async ({ cartPage, checkoutStepOnePage }) => {
    await cartPage.proceedToCheckout();
    
    // First name required
    await checkoutStepOnePage.fillCheckoutInfo('', CheckoutData.validCustomer.lastName, CheckoutData.validCustomer.postalCode);
    await checkoutStepOnePage.clickContinue();
    expect(await checkoutStepOnePage.getErrorMessage()).toBe(ErrorMessages.firstNameRequired);
    
    // Last name required
    await checkoutStepOnePage.fillCheckoutInfo(CheckoutData.validCustomer.firstName, '', CheckoutData.validCustomer.postalCode);
    await checkoutStepOnePage.clickContinue();
    expect(await checkoutStepOnePage.getErrorMessage()).toBe(ErrorMessages.lastNameRequired);
    
    // Postal code required
    await checkoutStepOnePage.fillCheckoutInfo(CheckoutData.validCustomer.firstName, CheckoutData.validCustomer.lastName, '');
    await checkoutStepOnePage.clickContinue();
    expect(await checkoutStepOnePage.getErrorMessage()).toBe(ErrorMessages.postalCodeRequired);
  });

  test('Should complete full checkout flow with pricing validation', { tag: ['@checkout', '@regression', '@smoke'] }, async ({ cartPage, checkoutStepOnePage, checkoutStepTwoPage, checkoutCompletePage, productsPage, page }) => {
    await cartPage.proceedToCheckout();
    await checkoutStepOnePage.fillCheckoutInfo(
      CheckoutData.validCustomer.firstName,
      CheckoutData.validCustomer.lastName,
      CheckoutData.validCustomer.postalCode
    );
    await checkoutStepOnePage.clickContinue();
    
    // Verify checkout overview pricing
    expect(await checkoutStepTwoPage.isCheckoutStepTwoDisplayed()).toBeTruthy();
    const subtotal = parsePrice(await checkoutStepTwoPage.getSubtotal());
    const tax = parsePrice(await checkoutStepTwoPage.getTax());
    const total = parsePrice(await checkoutStepTwoPage.getTotal());
    expect(subtotal).toBe(parsePrice(Products.backpack.price));
    expect(total).toBeCloseTo(subtotal + tax, 2);
    
    await checkoutStepTwoPage.clickFinish();
    
    await expect(page).toHaveURL(URLPatterns.checkoutComplete);
    expect(await checkoutCompletePage.isCheckoutCompleteDisplayed()).toBeTruthy();
    expect(await checkoutCompletePage.getCompleteHeader()).toBe('Thank you for your order!');
    
    await checkoutCompletePage.clickBackHome();
    await expect(page).toHaveURL(URLPatterns.inventory);
    expect(await productsPage.getCartItemCount()).toBe(0);
  });

  test('Should checkout with multiple items and correct total', { tag: ['@checkout', '@regression'] }, async ({ productsPage, cartPage, checkoutStepOnePage, checkoutStepTwoPage, page }) => {
    await cartPage.continueShopping();
    await productsPage.addProductToCartByName(Products.bikeLight.name);
    await productsPage.goToCart();
    
    expect(await cartPage.getCartItemCount()).toBe(2);

    await cartPage.proceedToCheckout();
    await checkoutStepOnePage.fillCheckoutInfo(
      CheckoutData.validCustomer.firstName,
      CheckoutData.validCustomer.lastName,
      CheckoutData.validCustomer.postalCode
    );
    await checkoutStepOnePage.clickContinue();

    const subtotal = parsePrice(await checkoutStepTwoPage.getSubtotal());
    const expectedSubtotal = parsePrice(Products.backpack.price) + parsePrice(Products.bikeLight.price);
    expect(subtotal).toBeCloseTo(expectedSubtotal, 2);

    await checkoutStepTwoPage.clickFinish();
    await expect(page).toHaveURL(URLPatterns.checkoutComplete);
  });
});
