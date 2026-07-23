import {Locator, Page} from "@playwright/test";

export class BasePage {
    protected readonly page: Page;
    private readonly navigationBar: Locator;
    private readonly userIcon: Locator;
    private readonly createNewButton: Locator;

     constructor(page: Page) {
        this.page = page;
        this.navigationBar = page.locator("#sidebar_list");
        this.userIcon = page.getByRole("button", {name: "User"});
        this.createNewButton = page.getByRole("button", {name: "Create New"});
    }

    async navigateToModule(module: string) {
        await this.navigationBar.getByRole("link", {name: module}).click();
    }

    async openUserTab() {
        await this.userIcon.click();
    }

    async clickCreateNewRecord() {
         await this.createNewButton.click();
    }

    async goBackToList() {
         await this.page.getByText("Back to List").click();
    }

    async searchByText(text: string) {
        await this.page.locator("input#search_field").fill(text);
    }
}