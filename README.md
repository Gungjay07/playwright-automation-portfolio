# Playwright Automation Portfolio

A test automation project built with Playwright and TypeScript, covering UI and API testing for a demo e-commerce application.

This is a portfolio project built as part of my learning journey in QA automation.

## Tech Stack

- [Playwright](https://playwright.dev/) — browser automation and test runner
- TypeScript
- Node.js
- GitHub Actions — for running tests on push/PR

## What is Tested

**UI Tests** — target: [SauceDemo](https://www.saucedemo.com/) (an open demo site made for automation practice)

| Area         | Scenarios |
|--------------|-----------|
| Login        | Valid login, invalid credentials, empty fields, locked-out user, logout |
| Products     | Product list count, sorting by price, product detail page, add to cart |
| Cart         | Item appears in cart, cart badge count, remove item, empty cart state |
| Checkout     | Fill customer info, missing fields validation, complete order |

**API Tests** — target: [JSONPlaceholder](https://jsonplaceholder.typicode.com/) (a free fake REST API for testing)

| Test | Description |
|------|-------------|
| GET /posts | Returns array of posts with status 200 |
| GET /posts/1 | Returns a single post with correct fields |
| POST /posts | Creates a post and returns status 201 |
| GET /posts/999 | Returns 404 for non-existent resource |
| GET /posts?userId=1 | Filters posts by user ID |
| GET /users/1 | Returns user object with expected structure |

## Project Structure

```
playwright-automation-portfolio/
├── tests/
│   ├── auth/
│   │   └── login.spec.ts        # login and logout scenarios
│   ├── products/
│   │   └── product.spec.ts      # product list, sort, detail, add to cart
│   ├── cart/
│   │   └── cart.spec.ts         # cart operations
│   ├── checkout/
│   │   └── checkout.spec.ts     # checkout flow and validation
│   └── api/
│       └── api.spec.ts          # API request and response tests
├── pages/
│   ├── LoginPage.ts             # selectors and actions for the login page
│   ├── InventoryPage.ts         # selectors and actions for the product list page
│   ├── CartPage.ts              # selectors and actions for the cart page
│   └── CheckoutPage.ts          # selectors and actions for checkout pages
├── fixtures/
│   └── testData.ts              # test credentials and customer info
├── .github/
│   └── workflows/
│       └── playwright.yml       # GitHub Actions CI workflow
├── playwright.config.ts
├── package.json
└── tsconfig.json
```

**Why Page Object Model?**
Multiple test files use the same pages (Login, Inventory). Without POM, the same selectors would be duplicated across files. POM keeps selectors in one place so that if the UI changes, only the page class needs to be updated.

## Installation

```bash
git clone https://github.com/Gungjay07/playwright-automation-portfolio.git
cd playwright-automation-portfolio
npm install
npx playwright install chromium
```

## How to Run Tests

Run all tests (headless):
```bash
npm test
```

Run a specific test suite:
```bash
npm run test:auth
npm run test:products
npm run test:cart
npm run test:checkout
npm run test:api
```

## How to Run in Headed Mode

```bash
npm run test:headed
```

Or for a specific file:
```bash
npx playwright test tests/auth/login.spec.ts --headed
```

## How to Run a Specific Test

Run by test name (uses grep):
```bash
npx playwright test --grep "should login successfully"
```

Run a specific file:
```bash
npx playwright test tests/checkout/checkout.spec.ts
```

## How to View the HTML Report

After running tests, open the report:
```bash
npm run report
```

The report includes screenshots and traces for failed tests.

## API Testing

API tests use Playwright's built-in `request` fixture — no additional HTTP library needed.

The tests cover basic CRUD operations, status code validation, response structure, and a negative case (404).

```bash
npm run test:api
```

## CI/CD

GitHub Actions runs all tests on every push and pull request to `main`. If any tests fail, the HTML report is uploaded as an artifact and can be downloaded from the Actions tab.

See: [`.github/workflows/playwright.yml`](.github/workflows/playwright.yml)

## Future Improvements

- Add more edge case tests (e.g., XSS in input fields, special characters)
- Add cross-browser testing (Firefox, WebKit)
- Add visual regression testing with Playwright screenshots
- Explore Playwright's test fixture system for shared login state
- Add more complete API test coverage with schema validation
