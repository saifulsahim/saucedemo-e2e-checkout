const { expect } = require('@playwright/test');

class DashboardPage {
    constructor(page) {
        this.title = page.locator('[data-test="title"]');
        this.products = page.locator('[data-test="inventory-item"]');
        this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
        this.cartLink = page.locator('[data-test="shopping-cart-link"]');
    }

    async verifyPageIsOpened() {
        await expect(this.title).toHaveText('Products');
    }

    async addProductToCart(productName) {
        const product = this.products.filter({ hasText: productName });
        await product.getByRole('button', { name: 'Add to cart' }).click();
    }

    async verifyCartCount(count) {
        await expect(this.cartBadge).toHaveText(String(count));
    }

    async navigateToCart() {
        await this.cartLink.click();
    }
}
module.exports = { DashboardPage };
