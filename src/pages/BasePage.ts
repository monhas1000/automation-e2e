import { Page, Locator } from '@playwright/test';

export abstract class BasePage {
  protected page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async navigate(path: string = '') {
    await this.page.goto(path);
  }

  async waitForPageLoad() {
    await this.page.waitForLoadState('domcontentloaded');
  }

  async getTitle() {
    return await this.page.title();
  }

  async getCurrentUrl() {
    return this.page.url();
  }

  async takeScreenshot(name: string): Promise<Buffer> {
    return await this.page.screenshot({ path: `screenshots/${name}.png` });
  }

  protected async click(locator: Locator) {
    await locator.click();
  }

  protected async fill(locator: Locator, text: string) {
    await locator.fill(text);
  }

  protected async getText(locator: Locator) {
    return await locator.innerText();
  }

  protected async isVisible(locator: Locator)  {
    return await locator.isVisible();
  }

  protected async waitForElement(locator: Locator) {
    await locator.waitFor({ state: 'visible' });
  }
}
