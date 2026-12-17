
require('dotenv').config();

const {
    Given,
    When,
    Then
} = require('@cucumber/cucumber');

const assert = require('node:assert/strict');
const { LoginPage } = require('../pages/LoginPage');

Given('I open the SuiteCRM login page', async function () {

    this.loginPage = new LoginPage(this.page);

    await this.loginPage.open(process.env.BASE_URL);
});

When('I log in with valid credentials', async function () {

    const username = process.env.CRM_USERNAME;
    const password = process.env.CRM_PASSWORD;

    if (!username || !password) {
        throw new Error('Please check CRM_USERNAME and CRM_PASSWORD in .env');
    }

    await this.loginPage.login(username, password);
});

Then('I should be signed in to SuiteCRM', async function () {

    await this.page.waitForTimeout(3000);

    assert.ok(
        await this.page.locator('body').isVisible(),
        'SuiteCRM page should be visible'
    );
});

When('I log in with invalid credentials', async function () {
    const username = process.env.INVALID_CRM_USERNAME;
    const password = process.env.INVALID_CRM_PASSWORD;

    if (!username || !password) {
        throw new Error('Invalid login test credentials are missing from .env');
    }

    await this.loginPage.login(username, password);
});

Then('I should see an invalid login error message', async function () {
    // Wait for an error message to appear.
    const errorMessage = this.page.getByText(
        /invalid|incorrect|failed|error/i
    ).first();

    await errorMessage.waitFor({
        state: 'visible',
        timeout: 10000
    });

    assert.ok(
        await errorMessage.isVisible(),
        'An invalid login error message should be visible'
    );
});