const { test } = require('@playwright/test');
const { POManager } = require('../pageobjects/POManager');
const dataset = require('../utils/testData.json');

// Runs once for each set of data in testData.json
for (const data of dataset) {
    test(`Add to cart and checkout with ${data.testName}`, async ({ page }) => {
        const poManager = new POManager(page);
        const loginPage = poManager.getLoginPage();
        const dashboardPage = poManager.getDashboardPage();
        const cartPage = poManager.getCartPage();
        const checkoutPage = poManager.getCheckoutPage();

        // 1. Login
        await loginPage.goTo();
        await loginPage.validLogin(data.username, data.password);
        await dashboardPage.verifyPageIsOpened();

        // 2. Add products to the cart
        for (const product of data.products) {
            await dashboardPage.addProductToCart(product);
        }
        await dashboardPage.verifyCartCount(data.products.length);

        // 3. Check the cart
        await dashboardPage.navigateToCart();
        await cartPage.verifyProductsAreDisplayed(data.products);

        // 4. Checkout
        await cartPage.checkout();
        await checkoutPage.fillDetails('Test', 'User', '1207');
        await checkoutPage.verifyOrderSummary(data.products);
        await checkoutPage.finishOrder();
        await checkoutPage.verifyOrderIsPlaced();
    });
}

test('Checkout shows an error when first name is empty', async ({ page }) => {
    const poManager = new POManager(page);
    const loginPage = poManager.getLoginPage();
    const dashboardPage = poManager.getDashboardPage();
    const cartPage = poManager.getCartPage();
    const checkoutPage = poManager.getCheckoutPage();

    await loginPage.goTo();
    await loginPage.validLogin(dataset[0].username, dataset[0].password);
    await dashboardPage.addProductToCart(dataset[0].products[0]);
    await dashboardPage.navigateToCart();
    await cartPage.checkout();
    await checkoutPage.fillDetails('', 'User', '1207');

    await checkoutPage.verifyErrorMessage('Error: First Name is required');
});
