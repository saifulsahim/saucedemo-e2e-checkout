# SauceDemo Cart and Checkout Automation

Automated UI tests for [saucedemo.com](https://www.saucedemo.com/) that verify a user can
**add products to the cart and complete checkout**.

Built with **Playwright Test** and **JavaScript**, using the **Page Object Model (POM)**.

## Tech stack

| Tool | Purpose |
|---|---|
| Playwright Test | Test runner, browser automation and assertions |
| JavaScript (Node.js) | Language; each page is a class |
| Page Object Model | Keeps locators and page actions out of the tests |
| GitHub Actions | Runs the tests on every push |

## Requirements
- Node.js 20 or later (with npm)
- Internet access (the tests run against the live site)

## Setup
    git clone https://github.com/saifulsahim/saucedemo-e2e-checkout.git
    cd saucedemo-e2e-checkout
    npm ci
    npx playwright install chromium

On Linux, use `npx playwright install --with-deps chromium`.

**Windows PowerShell:** if you see "running scripts is disabled", use
`npm.cmd` / `npx.cmd` instead of `npm` / `npx`.

## Run
    npm test                  # run all tests (headless)
    npm run test:headed       # run with a visible browser
    npm run report            # open the HTML report

## What is tested

| # | Test | Checks |
|---|---|---|
| 1 | Add to cart and checkout with one product | Products page opens, cart badge shows 1, cart and order summary list the product, "Thank you for your order!" is shown |
| 2 | Add to cart and checkout with two products | Same checks with two products; cart badge shows 2 |
| 3 | Checkout shows an error when first name is empty | "Error: First Name is required" is shown |

Tests 1 and 2 are the same test, run once for each data set in `utils/testData.json`.

### Checkout flow

Each step is followed by an assertion (✔).

```mermaid
flowchart LR
    A[Login] --> A1[✔ Products page opens]
    A1 --> B[Add products] --> B1[✔ Cart badge count]
    B1 --> C[Open cart] --> C1[✔ Products in cart]
    C1 --> D[Enter details] --> D1[✔ Products in order summary]
    D1 --> E[Finish] --> E1[✔ Thank you for your order!]
```

## How the framework works

```mermaid
flowchart TD
    DATA["utils/testData.json<br/>user and products"] --> TEST
    TEST["tests/checkout.spec.js<br/>test steps only"] --> POM["POManager.js<br/>creates all page objects"]
    POM --> LP["LoginPage.js<br/>open site, log in"]
    POM --> DP["DashboardPage.js<br/>add to cart, cart badge"]
    POM --> CP["CartPage.js<br/>products in cart, checkout"]
    POM --> CO["CheckoutPage.js<br/>details, summary, finish, errors"]
    LP & DP & CP & CO --> APP(("saucedemo.com"))
```

- **Test file** describes *what* to do, step by step. It has no locators.
- **Page objects** know *how* to do it: each class holds the locators of one page,
  its actions (e.g. `addProductToCart`) and its checks (e.g. `verifyCartCount`).
- **POManager** creates all page objects in one place, so each test starts with one line.
- **Test data** lives in JSON. Adding a new entry adds a new test run, with no code change.

If the site changes, only the page object for that page needs to be updated.

## Project structure

    saucedemo-e2e-checkout/
    ├── pageobjects/
    │   ├── POManager.js         # creates and returns all page objects
    │   ├── LoginPage.js         # open the site, log in
    │   ├── DashboardPage.js     # Products page: add to cart, cart badge
    │   ├── CartPage.js          # cart contents, start checkout
    │   └── CheckoutPage.js      # customer details, order summary, finish, errors
    ├── tests/
    │   └── checkout.spec.js     # test cases
    ├── utils/
    │   └── testData.json        # test data
    ├── .github/workflows/
    │   └── playwright.yml       # runs the tests on every push
    ├── playwright.config.js     # browser, timeouts, reporters, screenshots, traces
    └── package.json             # dependencies and npm scripts

## Reports and debugging
- The terminal lists every test and its result as it runs.
- An HTML report is saved in `playwright-report/` with a screenshot of every test (`npm run report`).
- A trace (step-by-step recording) is kept for any failed test and can be opened from the report.
- GitHub Actions runs the tests on every push and saves the HTML report as a downloadable artifact (Actions tab).
