import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProductsPage extends BasePage {
  private readonly pageTitle: Locator;
  private readonly inventoryContainer: Locator;
  private readonly inventoryItems: Locator;
  private readonly sortDropdown: Locator;
  private readonly shoppingCartLink: Locator;
  private readonly shoppingCartBadge: Locator;
  private readonly burgerMenuButton: Locator;

  constructor(page: Page) {
    super(page);
    this.pageTitle = page.locator('[data-test="title"]');
    this.inventoryContainer = page.locator('[data-test="inventory-container"]');
    this.inventoryItems = page.locator('[data-test="inventory-item"]');
    this.sortDropdown = page.locator('[data-test="product-sort-container"]');
    this.shoppingCartLink = page.locator('[data-test="shopping-cart-link"]');
    this.shoppingCartBadge = page.locator('[data-test="shopping-cart-badge"]');
    this.burgerMenuButton = page.locator('#react-burger-menu-btn');
  }

  async goto() {
    await this.navigate('/inventory.html');
    await this.waitForPageLoad();
  }

  async isProductsPageDisplayed()  {
    return await this.inventoryContainer.isVisible();
  }

  async getPageTitle() {
    return await this.pageTitle.innerText();
  }

  async getProductCount() {
    return await this.inventoryItems.count();
  }

  async getAllProductNames() {
    const names: string[] = [];
    const items = await this.page.locator('[data-test="inventory-item-name"]').all();
    for (const item of items) {
      names.push(await item.innerText());
    }
    return names;
  }

  async getAllProductPrices(): Promise<number[]> {
    const prices: number[] = [];
    const priceElements = await this.page.locator('[data-test="inventory-item-price"]').all();
    for (const element of priceElements) {
      const priceText = await element.innerText();
      prices.push(parseFloat(priceText.replace('$', '')));
    }
    return prices;
  }

  async sortBy(option: 'az' | 'za' | 'lohi' | 'hilo') {
    await this.sortDropdown.selectOption(option);
  }

  async addProductToCartByName(productName: string) {
    const productItem = this.page.locator('[data-test="inventory-item"]').filter({
      hasText: productName
    });
    await productItem.locator('button[data-test^="add-to-cart"]').click();
  }

  async removeProductFromCartByName(productName: string) {
    const productItem = this.page.locator('[data-test="inventory-item"]').filter({
      hasText: productName
    });
    await productItem.locator('button[data-test^="remove"]').click();
  }

  async addProductToCartByIndex(index: number) {
    const addButton = this.inventoryItems.nth(index).locator('button[data-test^="add-to-cart"]');
    await addButton.click();
  }

  async removeProductFromCartByIndex(index: number) {
    const removeButton = this.inventoryItems.nth(index).locator('button[data-test^="remove"]');
    await removeButton.click();
  }

  async getCartItemCount() {
    const isVisible = await this.shoppingCartBadge.isVisible();
    if (!isVisible) return 0;
    const count = await this.shoppingCartBadge.innerText();
    return parseInt(count);
  }

  async goToCart() {
    await this.shoppingCartLink.click();
  }

  async openBurgerMenu() {
    await this.burgerMenuButton.click();
  }

  async clickProductByName(productName: string) {
    await this.page.locator('[data-test="inventory-item-name"]').filter({ hasText: productName }).click();
  }

  async getProductPrice(productName: string) {
    const productItem = this.page.locator('[data-test="inventory-item"]').filter({
      hasText: productName
    });
    return await productItem.locator('[data-test="inventory-item-price"]').innerText();
  }

  async getProductDescription(productName: string) {
    const productItem = this.page.locator('[data-test="inventory-item"]').filter({
      hasText: productName
    });
    return await productItem.locator('[data-test="inventory-item-desc"]').innerText();
  }

  async isAddToCartButtonVisible(productName: string)  {
    const productItem = this.page.locator('[data-test="inventory-item"]').filter({
      hasText: productName
    });
    return await productItem.locator('button[data-test^="add-to-cart"]').isVisible();
  }

  async isRemoveButtonVisible(productName: string)  {
    const productItem = this.page.locator('[data-test="inventory-item"]').filter({
      hasText: productName
    });
    return await productItem.locator('button[data-test^="remove"]').isVisible();
  }
}
