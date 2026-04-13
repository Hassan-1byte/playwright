import { Page, expect } from "@playwright/test";
const USERNAME = 'admin';
const PASSWORD = 'admin';
const BASIC_AUTH_URL_PATH = '/basic_auth';

export class LoginPage {

    readonly page: Page
    readonly baseURL: string;

    constructor(page: Page, baseURL: string = 'https://the-internet.herokuapp.com') {
        this.page = page
        this.baseURL = baseURL;
    }

    async clickBasicAuth() {
        await this.page.getByText('Basic Auth').click()
    }

    async performBasicAuthLogin(username: string = USERNAME, password: string = PASSWORD) {

        // 1. Construct the Basic Auth URL
        // We ensure the base URL doesn't have the protocol for proper injection.
        const cleanBase = this.baseURL.replace(/https?:\/\//, '');

        // Structure: https://username:password@the-internet.herokuapp.com/basic_auth
        const basicAuthUrl = `https://${username}:${password}@${cleanBase}${BASIC_AUTH_URL_PATH}`;

        // 2. Navigate directly to the authenticated URL
        await this.page.goto(basicAuthUrl);

        // 3. Assertion: Verify Successful Authentication

        // Ensure the success message is visible and correct
        const successMessageLocator = this.page.locator('.example p');
        await expect(successMessageLocator).toBeVisible({ timeout: 5000 });
        await expect(successMessageLocator).toHaveText('Congratulations! You must have the proper credentials.');

        console.log('Basic Authentication successful via POM method.');
    }


}