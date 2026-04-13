import { expect, Page } from "@playwright/test";

export class AlertPage {

    private readonly page: Page

    constructor(page: Page) {
        this.page = page
    }


    async selectJavaScriptAlertsOption() {
        await this.page.getByText('JavaScript Alerts').click()
        expect(this.page.locator('.example h3', { hasText: 'JavaScript Alerts' }))
    }

    // First Button Option
    async selectFirstButtonOption() {

        this.page.once('dialog', dialog => {
            expect(dialog.message()).toEqual('I am a JS Alert')
            dialog.dismiss()
        })

        await this.page.getByRole('button', { name: 'Click for JS Alert' }).click()

    }

    // Second Button Option
    async selectSecondButtonOption() {

        this.page.once('dialog', dialog => {
            expect(dialog.message()).toEqual('I am a JS Confirm')
            dialog.dismiss()
        })

        await this.page.getByRole('button', { name: 'Click for JS Confirm' }).click()

    }

    // Third Button Option
    async selectThirdButtonOption() {

        const myMessage = "Hello Hassan!";

        this.page.once('dialog', dialog => {
            expect(dialog.message()).toEqual('I am a JS prompt')
            dialog.accept(myMessage)
        })

        await this.page.getByRole('button', { name: 'Click for JS Prompt' }).click()

        expect(this.page.locator('.example #result', { hasText: myMessage }))


    }

}