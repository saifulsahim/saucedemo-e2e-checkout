# SauceDemo cart and checkout automation

UI tests for https://www.saucedemo.com/ using Playwright Test and JavaScript,
structured with the Page Object Model.

## Requirements
- Node.js 20 or later (with npm)
- Internet access

## Setup
    npm ci
    npx playwright install chromium

On Linux, use `npx playwright install --with-deps chromium`.

## Run
    npm test                  # headless
    npm run test:headed       # visible browser
    npm run report            # open the HTML report

## What is tested (3 tests)
1. Add one product to the cart and complete checkout
2. Add two products to the cart and complete checkout
3. Checkout shows an error when first name is empty

## Structure
    pageobjects/          one class per page, plus POManager
    tests/                test cases
    utils/testData.json   test data
    playwright.config.js  settings
    .github/workflows/    runs the tests on every push
