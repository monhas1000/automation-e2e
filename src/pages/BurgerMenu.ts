import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class BurgerMenu extends BasePage {
  private readonly menuButton: Locator;
  private readonly closeMenuButton: Locator;
  private readonly menuWrap: Locator;
  private readonly allItemsLink: Locator;
  private readonly aboutLink: Locator;
  private readonly logoutLink: Locator;
  private readonly resetAppStateLink: Locator;

  constructor(page: Page) {
    super(page);
    this.menuButton = page.locator('#react-burger-menu-btn');
    this.closeMenuButton = page.locator('#react-burger-cross-btn');
    this.menuWrap = page.locator('.bm-menu-wrap');
    this.allItemsLink = page.locator('[data-test="inventory-sidebar-link"]');
    this.aboutLink = page.locator('[data-test="about-sidebar-link"]');
    this.logoutLink = page.locator('[data-test="logout-sidebar-link"]');
    this.resetAppStateLink = page.locator('[data-test="reset-sidebar-link"]');
  }

  async openMenu() {
    await this.menuButton.click();
    await this.page.waitForFunction(() => {
      const menu = document.querySelector('.bm-menu-wrap');
      return menu && menu.getAttribute('aria-hidden') === 'false';
    }, { timeout: 5000 });
  }

  async closeMenu() {
    await this.closeMenuButton.click();
    await this.page.waitForFunction(() => {
      const menu = document.querySelector('.bm-menu-wrap');
      return menu && menu.getAttribute('aria-hidden') === 'true';
    }, { timeout: 5000 });
  }

  async isMenuOpen()  {
    try {
      const ariaHidden = await this.menuWrap.getAttribute('aria-hidden');
      return ariaHidden === 'false';
    } catch {
      return false;
    }
  }

  async isMenuClosed()  {
    try {
      const ariaHidden = await this.menuWrap.getAttribute('aria-hidden');
      return ariaHidden === 'true';
    } catch {
      return true;
    }
  }

  async clickAllItems() {
    await this.allItemsLink.click();
  }

  async clickAbout() {
    await this.aboutLink.click();
  }

  async clickLogout() {
    await this.logoutLink.click();
  }

  async clickResetAppState() {
    await this.resetAppStateLink.click();
  }

  async isAllItemsLinkVisible()  {
    return await this.allItemsLink.isVisible();
  }

  async isAboutLinkVisible()  {
    return await this.aboutLink.isVisible();
  }

  async isLogoutLinkVisible()  {
    return await this.logoutLink.isVisible();
  }

  async isResetAppStateLinkVisible()  {
    return await this.resetAppStateLink.isVisible();
  }

  async getAllMenuItems() {
    const items: string[] = [];
    const menuItems = await this.page.locator('.bm-item').all();
    for (const item of menuItems) {
      const text = await item.innerText();
      if (text.trim()) {
        items.push(text.trim());
      }
    }
    return items;
  }
}
