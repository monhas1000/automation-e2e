import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class CheckoutStepTwoPage extends BasePage {
  private readonly pageTitle: Locator;
  private readonly cartItems: Locator;
  private readonly subtotalLabel: Locator;
  private readonly taxLabel: Locator;
  private readonly totalLabel: Locator;
  private readonly finishButton: Locator;
  private readonly cancelButton: Locator;

  constructor(page: Page) {
    super(page);
    this.pageTitle = page.locator('[data-test="title"]');
    this.cartItems = page.locator('[data-test="inventory-item"]');
    this.subtotalLabel = page.locator('[data-test="subtotal-label"]');
    this.taxLabel = page.locator('[data-test="tax-label"]');
    this.totalLabel = page.locator('[data-test="total-label"]');
    this.finishButton = page.locator('[data-test="finish"]');
    this.cancelButton = page.locator('[data-test="cancel"]');
  }

  async goto() {
    await this.navigate('/checkout-step-two.html');
    await this.waitForPageLoad();
  }

  async isCheckoutStepTwoDisplayed()  {
    return await this.finishButton.isVisible();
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

  async getSubtotal() {
    const text = await this.subtotalLabel.innerText();
    return text.replace('Item total: ', '');
  }

  async getTax() {
    const text = await this.taxLabel.innerText();
    return text.replace('Tax: ', '');
  }

  async getTotal() {
    const text = await this.totalLabel.innerText();
    return text.replace('Total: ', '');
  }

  async getPaymentInfo() {
    return await this.page.locator('[data-test="payment-info-value"]').innerText();
  }

  async getShippingInfo() {
    return await this.page.locator('[data-test="shipping-info-value"]').innerText();
  }

  async clickFinish() {
    await this.finishButton.click();
  }

  async clickCancel() {
    await this.cancelButton.click();
  }

  async isItemInCheckout(productName: string)  {
    const cartItem = this.page.locator('[data-test="inventory-item"]').filter({
      hasText: productName
    });
    return await cartItem.isVisible();
  }
}
