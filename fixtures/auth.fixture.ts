import {test as base} from '@playwright/test';
import {LoginPage} from "../pages/LoginPage";

type AuthFixture = {
    loginPage: LoginPage;
};

export const test = base.extend<AuthFixture>({
    loginPage: async ({page}, use) => {
        const loginPage = new LoginPage(page);
        await loginPage.open();
        await use(loginPage);
    },
});


export {expect} from '@playwright/test';