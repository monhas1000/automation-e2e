# SauceDemo E2E Test Automation

Playwright + TypeScript E2E tests for [SauceDemo](https://www.saucedemo.com/).

## Quick Start

```bash
npm install
npx playwright install
npm test
```

## Running Tests

```bash
# All tests
npm test

# By tag
npx playwright test --grep "@smoke"
npx playwright test --grep "@regression"
npx playwright test --grep "@login"
npx playwright test --grep "@cart"
npx playwright test --grep "@checkout"

```

## Test Tags

| Tag | Description |
|-----|-------------|
| `@smoke` | Critical path tests |
| `@regression` | Full regression suite |
| `@login` | Authentication tests |
| `@cart` | Shopping cart tests |
| `@checkout` | Checkout flow tests |
| `@products` | Product page tests |
| `@menu` | Burger menu tests |

## CI/CD

GitHub Actions workflow runs tests on `workflow_dispatch` with tag selection:
- `@smoke` - Smoke tests
- `@regression` - Regression tests  
- `@login` - Login tests
- `@cart` - Cart tests
- `@checkout` - Checkout tests
- `@products` - Product tests
- `@menu` - Menu tests

## Project Structure

```
├── src/
│   ├── data/          # Test data
│   ├── fixtures/      # Playwright fixtures
│   ├── pages/         # Page objects
│   └── utils/         # Helpers
├── tests/             # Test specs
└── playwright.config.ts
```