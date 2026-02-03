import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class CheckoutCompletePage extends BasePage {
  private readonly pageTitle: Locator;
  private readonly completeHeader: Locator;
  private readonly completeText: Locator;
  private readonly backHomeButton: Locator;
  private readonly ponyExpressImage: Locator;

  constructor(page: Page) {
    super(page);
    this.pageTitle = page.locator('[data-test="title"]');
    this.completeHeader = page.locator('[data-test="complete-header"]');
    this.completeText = page.locator('[data-test="complete-text"]');
    this.backHomeButton = page.locator('[data-test="back-to-products"]');
    this.ponyExpressImage = page.locator('[data-test="pony-express"]');
  }

  async goto() {
    await this.navigate('/checkout-complete.html');
    await this.waitForPageLoad();
  }

  async isCheckoutCompleteDisplayed()  {
    return await this.completeHeader.isVisible();
  }

  async getPageTitle() {
    return await this.pageTitle.innerText();
  }

  async getCompleteHeader() {
    return await this.completeHeader.innerText();
  }

  async getCompleteText() {
    return await this.completeText.innerText();
  }

  async clickBackHome() {
    await this.backHomeButton.click();
  }

  async isPonyExpressImageVisible()  {
    return await this.ponyExpressImage.isVisible();
  }
}
