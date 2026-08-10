import { test as base, expect } from "@playwright/test"
import LoginPage from "../pages/LoginPage";
import InventoryPage from "../pages/InventoryPage"
import CartPage from "../pages/CartPage";
import Logger from "../utils/Logger.js";

const test = base.extend({

    loginPage: async ({ page }, use) => {
        await use((new LoginPage(page)))
    },
    inventoryPage: async ({ page }, use) => {
        await use(new InventoryPage(page))
    },

    loggedInPage: async ({ page }, use) => {

        const loginPage = new LoginPage(page);
        await loginPage.open();
        await loginPage.login("standard_user", 'secret_sauce');
        await page.waitForURL(/inventory/);
        await use(page);

    }
})

test.afterEach(async ({ }, testInfo) => {
    if (testInfo.status === 'failed') {
        const errorMessage = testInfo.error?.message || testInfo.error || 'Unknown error';
        Logger.testFail(testInfo.title, errorMessage);
    }
});

export { test, expect };

