import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  private readonly usernameInput: Locator;
  private readonly passwordInput: Locator;
  private readonly loginButton: Locator;
  private readonly errorMessage: Locator;
  private readonly errorButton: Locator;
  private readonly loginLogo: Locator;

  constructor(page: Page) {
    super(page);
    this.usernameInput = page.locator('[data-test="username"]');
    this.passwordInput = page.locator('[data-test="password"]');
    this.loginButton = page.locator('[data-test="login-button"]');
    this.errorMessage = page.locator('[data-test="error"]');
    this.errorButton = page.locator('.error-button');
    this.loginLogo = page.locator('.login_logo');
  }

  async goto() {
    await this.navigate('/');
    await this.waitForPageLoad();
  }

  async login(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async getErrorMessage() {
    await this.errorMessage.waitFor({ state: 'visible' });
    return await this.errorMessage.innerText();
  }

  async isErrorDisplayed()  {
    return await this.errorMessage.isVisible();
  }

  async closeError() {
    await this.errorButton.click();
  }

  async isLoginPageDisplayed()  {
    return await this.loginLogo.isVisible();
  }

  async getUsernameInputValue() {
    return await this.usernameInput.inputValue();
  }

  async getPasswordInputValue() {
    return await this.passwordInput.inputValue();
  }

  async isUsernameInputEmpty()  {
    const value = await this.getUsernameInputValue();
    return value === '';
  }

  async isPasswordInputEmpty()  {
    const value = await this.getPasswordInputValue();
    return value === '';
  }

  async clearInputs() {
    await this.usernameInput.clear();
    await this.passwordInput.clear();
  }
}
