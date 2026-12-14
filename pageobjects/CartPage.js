const { expect } = require('@playwright/test');

class CartPage {
    constructor(page) {
        this.productNames = page.locator('[data-test="inventory-item-name"]');
        this.checkoutButton = page.locator('[data-test="checkout"]');
    }

    async verifyProductsAreDisplayed(products) {
        await expect(this.productNames).toHaveText(products);
    }

    async checkout() {
        await this.checkoutButton.click();
    }
}
module.exports = { CartPage };
