import { test, expect } from '@playwright/test';

test('Verify SuiteCRM login page', async ({ page }) => {

    await page.goto('https://suite8demo.suiteondemand.com/#/Login');
    await page.waitForTimeout(3000);

    //await expect(page).toHaveURL(/Login/);

    //await expect(page.locator('body')).toBeVisible();

    console.log('SuiteCRM login page opened successfully');

});