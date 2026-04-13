import { Page } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { AlertPage } from "../pages/AlertPage";
import { FramesPage } from "../pages/FramesPage";

export class PageManager {

    private readonly page: Page
    private readonly loginPage: LoginPage
    private readonly alertPage: AlertPage
    private readonly framesPage: FramesPage



    constructor(page: Page) {
        this.page = page
        this.loginPage = new LoginPage(this.page)
        this.alertPage = new AlertPage(this.page)
        this.framesPage = new FramesPage(this.page)

    }

    // Now we need to create methods that will return the instances of the all page objects.

    goToLoginPage() {
        return this.loginPage
    }


    goToAlertPage(){
        return this.alertPage
    }


    goToFramesPage(){
        return this.framesPage
    }
    
}