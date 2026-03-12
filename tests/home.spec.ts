import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/homePage';

test('Verify Playwright Get Started page', async ({ page }) => {

const home = new HomePage(page);

await home.navigate();
await home.clickGetStarted();

await expect(page).toHaveURL(/docs/);

});