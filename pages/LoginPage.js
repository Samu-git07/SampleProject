
class LoginPage {
    constructor(page) {
        this.page = page;

        // Login page locators
        this.usernameInput = page.getByRole('textbox', {
            name: 'Username'
        });

        this.passwordInput = page.getByRole('textbox', {
            name: 'Password'
        });

        this.loginButton = page.getByRole('button', {
            name: 'Log In'
        });
    }

    // Navigate to SuiteCRM
    async open(baseUrl) {
        await this.page.goto(baseUrl);
    }

    // Enter username
    async enterUsername(username) {
        await this.usernameInput.fill(username);
    }

    // Enter password
    async enterPassword(password) {
        await this.passwordInput.fill(password);
    }

    // Click Login button
    async clickLogin() {
        await this.loginButton.click();
    }

    // Perform complete login
    async login(username, password) {
        await this.enterUsername(username);
        await this.enterPassword(password);
        await this.clickLogin();
    }
}

module.exports = { LoginPage };
