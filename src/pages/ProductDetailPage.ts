import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProductDetailPage extends BasePage {
  private readonly productName: Locator;
  private readonly productDescription: Locator;
  private readonly productPrice: Locator;
  private readonly addToCartButton: Locator;
  private readonly removeButton: Locator;
  private readonly backToProductsButton: Locator;
  private readonly productImage: Locator;

  constructor(page: Page) {
    super(page);
    this.productName = page.locator('[data-test="inventory-item-name"]');
    this.productDescription = page.locator('[data-test="inventory-item-desc"]');
    this.productPrice = page.locator('[data-test="inventory-item-price"]');
    this.addToCartButton = page.locator('[data-test^="add-to-cart"]');
    this.removeButton = page.locator('[data-test^="remove"]');
    this.backToProductsButton = page.locator('[data-test="back-to-products"]');
    this.productImage = page.locator('.inventory_details_img');
  }

  async isProductDetailPageDisplayed()  {
    return await this.productName.isVisible();
  }

  async getProductName() {
    return await this.productName.innerText();
  }

  async getProductDescription() {
    return await this.productDescription.innerText();
  }

  async getProductPrice() {
    return await this.productPrice.innerText();
  }

  async addToCart() {
    await this.addToCartButton.click();
  }

  async removeFromCart() {
    await this.removeButton.click();
  }

  async goBackToProducts() {
    await this.backToProductsButton.click();
  }

  async isAddToCartButtonVisible()  {
    return await this.addToCartButton.isVisible();
  }

  async isRemoveButtonVisible()  {
    return await this.removeButton.isVisible();
  }

  async isProductImageVisible()  {
    return await this.productImage.isVisible();
  }
}
