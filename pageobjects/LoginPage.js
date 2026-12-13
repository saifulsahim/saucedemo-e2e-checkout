class LoginPage {
    constructor(page) {
        this.page = page;
        this.userName = page.locator('[data-test="username"]');
        this.password = page.locator('[data-test="password"]');
        this.loginButton = page.locator('[data-test="login-button"]');
    }

    async goTo() {
        await this.page.goto('https://www.saucedemo.com/');
    }

    async validLogin(username, password) {
        await this.userName.fill(username);
        await this.password.fill(password);
        await this.loginButton.click();
    }
}
module.exports = { LoginPage };
