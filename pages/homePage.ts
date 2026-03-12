import { Page } from '@playwright/test';
export class HomePage {

    constructor(private page: Page) {}

    async navigate () {
        await this.page.goto('https://playwright.dev/');
    }

    async clickGetStarted() {
        await this.page.getByRole('link', { name: 'Get Started' }).click();
    }

}