# SauceDemo E2E Test Automation Framework Documentation

## Table of Contents

1. [Framework Overview](#framework-overview)
2. [Project Structure](#project-structure)
3. [Architecture & Design Patterns](#architecture--design-patterns)
4. [Test Organization](#test-organization)
5. [Configuration](#configuration)
6. [CI/CD Integration](#cicd-integration)
7. [Assumptions & Limitations](#assumptions--limitations)
8. [Best Practices](#best-practices)

---

## Framework Overview

This is a **Playwright + TypeScript** end-to-end test automation framework designed for testing the [SauceDemo](https://www.saucedemo.com/) e-commerce web application.

### Technology Stack

| Component | Technology |
|-----------|------------|
| Test Framework | Playwright Test (`@playwright/test ^1.58.1`) |
| Language | TypeScript |
| Node.js Types | `@types/node ^25.2.0` |
| Package Manager | npm |
| CI/CD | GitHub Actions |

---

## Project Structure

```
automation-e2e/
├── .github/
│   └── workflows/
│       └── playwright.yml       # GitHub Actions CI/CD workflow
├── src/
│   ├── data/
│   │   └── general-data.ts      # Test data constants and configurations
│   ├── fixtures/
│   │   └── saucedemo-fixtures.ts # Custom Playwright fixtures
│   ├── pages/
│   │   ├── BasePage.ts          # Abstract base page class
│   │   ├── LoginPage.ts         # Login page object
│   │   ├── ProductsPage.ts      # Products listing page object
│   │   ├── ProductDetailPage.ts # Product detail page object
│   │   ├── CartPage.ts          # Shopping cart page object
│   │   ├── CheckoutStepOnePage.ts
│   │   ├── CheckoutStepTwoPage.ts
│   │   ├── CheckoutCompletePage.ts
│   │   ├── BurgerMenu.ts        # Burger menu component
│   │   └── PageExports.ts       # Barrel export file
│   └── utils/
│       └── helpers.ts           # Utility functions
├── tests/
│   ├── auth.spec.ts             # Authentication tests
│   ├── burger-menu.spec.ts      # Burger menu tests
│   ├── cart.spec.ts             # Shopping cart tests
│   ├── checkout.spec.ts         # Checkout flow tests
│   └── products.spec.ts         # Product page tests
├── playwright.config.ts         # Playwright configuration
├── package.json                 # Project dependencies and scripts
└── README.md                    # Quick start guide
```

---

## Architecture & Design Patterns

### 1. Page Object Model (POM)

The framework implements the **Page Object Model** design pattern, which encapsulates page-specific elements and actions into dedicated classes.

#### Base Page Pattern

All page objects extend the abstract `BasePage` class, which provides:

```typescript
export abstract class BasePage {
  protected page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  // Common navigation and utility methods
  async navigate(path: string = '') { ... }
  async waitForPageLoad() { ... }
  async getTitle() { ... }
  async getCurrentUrl() { ... }
  async takeScreenshot(name: string) { ... }

  // Protected helper methods for subclasses
  protected async click(locator: Locator) { ... }
  protected async fill(locator: Locator, text: string) { ... }
  protected async getText(locator: Locator) { ... }
  protected async isVisible(locator: Locator) { ... }
  protected async waitForElement(locator: Locator) { ... }
}
```

**Benefits:**
- Code reusability through inheritance
- Consistent interface across all page objects
- Encapsulation of common browser interactions

#### Page Object Implementation

Each page object:
- Extends `BasePage`
- Defines locators as private readonly properties
- Exposes public methods for page interactions
- Uses `data-test` attributes for reliable element selection

**Example:**
```typescript
export class LoginPage extends BasePage {
  private readonly usernameInput: Locator;
  private readonly passwordInput: Locator;
  private readonly loginButton: Locator;

  constructor(page: Page) {
    super(page);
    this.usernameInput = page.locator('[data-test="username"]');
    this.passwordInput = page.locator('[data-test="password"]');
    this.loginButton = page.locator('[data-test="login-button"]');
  }

  async login(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }
}
```

### 2. Custom Fixtures Pattern

The framework uses **Playwright's fixture system** to provide dependency injection for page objects and pre-configured states.

```typescript
type SaucedemoFixtures = {
  loginPage: LoginPage;
  productsPage: ProductsPage;
  cartPage: CartPage;
  checkoutStepOnePage: CheckoutStepOnePage;
  checkoutStepTwoPage: CheckoutStepTwoPage;
  checkoutCompletePage: CheckoutCompletePage;
  burgerMenu: BurgerMenu;
  productDetailPage: ProductDetailPage;
  authenticatedPage: Page;  // Pre-authenticated page state
};

export const test = base.extend<SaucedemoFixtures>({ ... });
```

**Benefits:**
- Automatic page object instantiation
- Clean test code without manual setup
- Reusable `authenticatedPage` fixture for tests requiring login
- Type-safe fixture access in tests

### 3. Data-Driven Testing

Test data is centralized in `src/data/general-data.ts`:

| Data Category | Purpose |
|---------------|---------|
| `TestUsers` | User credentials for different test scenarios |
| `CheckoutData` | Customer information for checkout tests |
| `Products` | Product details (name, price, description) |
| `ErrorMessages` | Expected error message strings |
| `PageTitles` | Expected page title strings |
| `URLs` / `URLPatterns` | URL paths and regex patterns for assertions |
| `SortOptions` | Product sorting options |
| `BurgerMenuItems` | Menu item labels |

**Benefits:**
- Single source of truth for test data
- Easy maintenance when application data changes
- Supports negative testing with invalid data sets

### 4. Barrel Export Pattern

`PageExports.ts` provides a single import point for all page objects:

```typescript
export { BasePage } from './BasePage';
export { LoginPage } from './LoginPage';
export { ProductsPage } from './ProductsPage';
// ... etc
```

**Benefits:**
- Cleaner imports in fixtures and tests
- Easier refactoring of page object locations

### 5. Utility Functions

`src/utils/helpers.ts` provides reusable utility functions:

| Function | Purpose |
|----------|---------|
| `clearBrowserState()` | Clears cookies, localStorage, sessionStorage |
| `generateRandomString()` | Generates random alphanumeric strings |
| `generateRandomEmail()` | Generates random test email addresses |
| `parsePrice()` / `formatPrice()` | Price string parsing and formatting |
| `sortArrayAscending()` / `sortArrayDescending()` | Array sorting utilities |
| `calculateTax()` / `calculateTotal()` | Price calculation helpers |
| `waitForNetworkIdle()` | Network idle state helper |
| `getTimestamp()` | ISO timestamp generation |

---

## Test Organization

### Test Tagging Strategy

Tests use Playwright's built-in tagging system for selective execution:

| Tag | Description |
|-----|-------------|
| `@smoke` | Critical path tests for quick validation |
| `@regression` | Full regression suite |
| `@login` | Authentication-related tests |
| `@cart` | Shopping cart functionality tests |
| `@checkout` | Checkout flow tests |
| `@products` | Product listing and detail tests |
| `@menu` | Burger menu navigation tests |

**Usage:**
```typescript
test('Should login successfully', { tag: ['@login', '@regression', '@smoke'] }, async ({ ... }) => {
  // test implementation
});
```

### Test Structure

Tests follow the **Arrange-Act-Assert** pattern:

```typescript
test.describe('Authentication Tests', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();  // Arrange: Navigate to login page
  });

  test('Should login successfully', async ({ loginPage, page }) => {
    // Act: Perform login
    await loginPage.login(username, password);
    
    // Assert: Verify successful login
    await expect(page).toHaveURL(URLPatterns.inventory);
  });
});
```

---

## Configuration

### Playwright Configuration (`playwright.config.ts`)

| Setting | Value | Description |
|---------|-------|-------------|
| `testDir` | `./tests` | Test files location |
| `fullyParallel` | `true` | Run tests in parallel |
| `retries` | 2 (CI) / 1 (local) | Retry failed tests |
| `workers` | 5 (CI) / auto (local) | Parallel worker count |
| `baseURL` | `https://www.saucedemo.com` | Base URL for navigation |
| `timeout` | 60000ms | Global test timeout |
| `actionTimeout` | 10000ms | Timeout for actions |
| `navigationTimeout` | 30000ms | Timeout for navigation |
| `expect.timeout` | 10000ms | Assertion timeout |

### Artifacts Configuration

| Artifact | Trigger |
|----------|---------|
| Trace | On first retry |
| Screenshot | Only on failure |
| Video | Retain on failure |

### Browser Projects

Currently configured for **Chromium** only. Firefox and WebKit are commented out but available.

### NPM Scripts

| Script | Command | Description |
|--------|---------|-------------|
| `npm test` | `npx playwright test` | Run all tests |
| `npm run test:headed` | `--headed` | Run with browser UI |
| `npm run test:chromium` | `--project=chromium` | Run on Chromium |
| `npm run test:debug` | `--debug` | Run in debug mode |
| `npm run report` | `show-report` | Open HTML report |
| `npm run clean` | `rimraf ...` | Clean reports/results |

---

## CI/CD Integration

### GitHub Actions Workflow

The workflow (`playwright.yml`) supports:

- **Manual trigger** (`workflow_dispatch`) with configurable inputs
- **Tag selection**: Choose which test suite to run
- **Browser selection**: Chromium, Firefox, or WebKit
- **Artifact upload**: HTML reports and test results retained for 30 days

### Workflow Inputs

| Input | Options | Default |
|-------|---------|---------|
| `tag_run` | @smoke, @regression, @login, @cart, @checkout, @products, @menu | @regression |
| `browser` | chromium, firefox, webkit | chromium |

---

## Assumptions & Limitations

### Assumptions

1. **Target Application Stability**
   - SauceDemo (https://www.saucedemo.com) is expected to be available and stable
   - Application structure and `data-test` attributes remain consistent
   - Test user credentials (`secret_sauce`) remain valid

2. **Environment**
   - Node.js 20+ is available
   - Network connectivity to saucedemo.com is reliable
   - CI environment has sufficient resources for parallel execution

3. **Test Data**
   - Product catalog (6 products) remains unchanged
   - Pricing and tax calculations follow current application logic (8% tax rate assumed)
   - Error messages match expected strings exactly

4. **Browser Support**
   - Primary testing on Chromium
   - Cross-browser testing available but not default

### Limitations

1. **No Database/API Access**
   - Tests rely solely on UI interactions
   - Cannot reset application state via backend
   - Limited ability to set up complex test scenarios

2. **Single Environment**
   - Configured for production SauceDemo only
   - No environment switching (dev/staging/prod)
   - Base URL is hardcoded in configuration

3. **Authentication Scope**
   - No OAuth/SSO testing
   - Limited to SauceDemo's built-in user types
   - No multi-factor authentication scenarios

4. **Test Isolation**
   - Cart state persists via localStorage
   - Tests using `authenticatedPage` fixture share login state
   - Some tests may require explicit state cleanup

5. **Parallel Execution Considerations**
   - All tests share the same application instance
   - No test data isolation between parallel workers
   - Cart operations may conflict if not properly isolated

6. **Reporting**
   - HTML report only (JSON/JUnit commented out)
   - No integration with external test management tools
   - No Slack/email notifications configured

7. **Visual Testing**
   - No visual regression testing implemented
   - `visual_user` test account exists but not utilized

8. **Mobile Testing**
   - No mobile viewport configurations
   - Desktop browsers only

9. **Performance Testing**
   - `performance_glitch_user` exists but no performance assertions
   - No load testing capabilities

10. **Accessibility Testing**
    - No accessibility (a11y) assertions implemented

---

## Best Practices

### Writing New Tests

1. **Use fixtures** for page object injection
2. **Tag tests** appropriately for selective execution
3. **Use data constants** from `general-data.ts`
4. **Follow AAA pattern** (Arrange-Act-Assert)
5. **Keep tests independent** and idempotent

### Adding New Page Objects

1. Extend `BasePage`
2. Define locators using `data-test` attributes
3. Export from `PageExports.ts`
4. Add fixture in `saucedemo-fixtures.ts`

### Locator Strategy

Prefer locators in this order:
1. `data-test` attributes (most reliable)
2. Semantic selectors (role, label)
3. CSS selectors
4. XPath (last resort)

---

## Quick Reference

### Running Tests

```bash
# Install dependencies
npm install
npx playwright install

# Run all tests
npm test

# Run by tag
npx playwright test --grep "@smoke"

# Run specific file
npm run test:auth

# Debug mode
npm run test:debug

# View report
npm run report
```

### File Locations

| Need | Location |
|------|----------|
| Add test data | `src/data/general-data.ts` |
| Add page object | `src/pages/` |
| Add utility | `src/utils/helpers.ts` |
| Add fixture | `src/fixtures/saucedemo-fixtures.ts` |
| Add test | `tests/*.spec.ts` |
| Configure Playwright | `playwright.config.ts` |

