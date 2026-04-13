import { test } from "@playwright/test";
import { PageManager } from "../core/PageManager";

// Main Page Object Spec File

test.beforeEach('Website', async ({ page }) => {
    await page.goto('https://the-internet.herokuapp.com/')
})

test('Login with valid credentials', async ({ page }) => {
    const pm = new PageManager(page)
    await pm.goToLoginPage().clickBasicAuth()
    await pm.goToLoginPage().performBasicAuthLogin()

})

test('Alert Page', async ({ page }) => {
    const pm = new PageManager(page)
    await pm.goToAlertPage().selectJavaScriptAlertsOption()
    await pm.goToAlertPage().selectFirstButtonOption()
    await pm.goToAlertPage().selectSecondButtonOption()
    await pm.goToAlertPage().selectThirdButtonOption()

})

test('Frames Page', async ({ page }) => {
    const pm = new PageManager(page)

})