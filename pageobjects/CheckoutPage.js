const { expect } = require('@playwright/test');

class CheckoutPage {
    constructor(page) {
        this.firstName = page.locator('[data-test="firstName"]');
        this.lastName = page.locator('[data-test="lastName"]');
        this.postalCode = page.locator('[data-test="postalCode"]');
        this.continueButton = page.locator('[data-test="continue"]');
        this.errorMessage = page.locator('[data-test="error"]');
        this.productNames = page.locator('[data-test="inventory-item-name"]');
        this.finishButton = page.locator('[data-test="finish"]');
        this.confirmationText = page.locator('[data-test="complete-header"]');
    }

    async fillDetails(firstName, lastName, postalCode) {
        await this.firstName.fill(firstName);
        await this.lastName.fill(lastName);
        await this.postalCode.fill(postalCode);
        await this.continueButton.click();
    }

    async verifyOrderSummary(products) {
        await expect(this.productNames).toHaveText(products);
    }

    async finishOrder() {
        await this.finishButton.click();
    }

    async verifyOrderIsPlaced() {
        await expect(this.confirmationText).toHaveText('Thank you for your order!');
    }

    async verifyErrorMessage(message) {
        await expect(this.errorMessage).toHaveText(message);
    }
}
module.exports = { CheckoutPage };
