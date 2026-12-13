class DashboardPage {
    constructor(page) {
        this.products = page.locator('.inventory_item');
        this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
        this.cartLink = page.locator('[data-test="shopping-cart-link"]');
    }

    async addProductToCart(productName) {
        const product = this.products.filter({ hasText: productName });
        await product.getByRole('button', { name: 'Add to cart' }).click();
    }

    async navigateToCart() {
        await this.cartLink.click();
    }
}
module.exports = { DashboardPage };
