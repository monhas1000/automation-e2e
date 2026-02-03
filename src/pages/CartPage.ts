import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class CartPage extends BasePage {
  private readonly pageTitle: Locator;
  private readonly cartItems: Locator;
  private readonly continueShoppingButton: Locator;
  private readonly checkoutButton: Locator;
  private readonly cartList: Locator;

  constructor(page: Page) {
    super(page);
    this.pageTitle = page.locator('[data-test="title"]');
    this.cartItems = page.locator('[data-test="inventory-item"]');
    this.continueShoppingButton = page.locator('[data-test="continue-shopping"]');
    this.checkoutButton = page.locator('[data-test="checkout"]');
    this.cartList = page.locator('[data-test="cart-list"]');
  }

  async goto() {
    await this.navigate('/cart.html');
    await this.waitForPageLoad();
  }

  async isCartPageDisplayed()  {
    return await this.cartList.isVisible();
  }

  async getPageTitle() {
    return await this.pageTitle.innerText();
  }

  async getCartItemCount() {
    return await this.cartItems.count();
  }

  async getCartItemNames() {
    const names: string[] = [];
    const items = await this.page.locator('[data-test="inventory-item-name"]').all();
    for (const item of items) {
      names.push(await item.innerText());
    }
    return names;
  }

  async getCartItemPrices() {
    const prices: string[] = [];
    const priceElements = await this.page.locator('[data-test="inventory-item-price"]').all();
    for (const element of priceElements) {
      prices.push(await element.innerText());
    }
    return prices;
  }

  async removeItemByName(productName: string) {
    const cartItem = this.page.locator('[data-test="inventory-item"]').filter({
      hasText: productName
    });
    await cartItem.locator('button[data-test^="remove"]').click();
  }

  async removeItemByIndex(index: number) {
    const removeButton = this.cartItems.nth(index).locator('button[data-test^="remove"]');
    await removeButton.click();
  }

  async continueShopping() {
    await this.continueShoppingButton.click();
  }

  async proceedToCheckout() {
    await this.checkoutButton.click();
  }

  async isItemInCart(productName: string)  {
    const cartItem = this.page.locator('[data-test="inventory-item"]').filter({
      hasText: productName
    });
    return await cartItem.isVisible();
  }

  async getItemQuantity(productName: string) {
    const cartItem = this.page.locator('[data-test="inventory-item"]').filter({
      hasText: productName
    });
    return await cartItem.locator('[data-test="item-quantity"]').innerText();
  }

  async isCartEmpty()  {
    const count = await this.getCartItemCount();
    return count === 0;
  }
}
