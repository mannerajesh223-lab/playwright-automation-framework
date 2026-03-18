import { Page } from '@playwright/test';
import { BASE_URL } from '../constants/env';
export class HomePage {

    constructor(private page: Page) {}

    async navigate () {
        await this.page.goto(BASE_URL);
    }

    async clickGetStarted() {
        await this.page.getByRole('link', { name: 'Get Started' }).click();
    }

}