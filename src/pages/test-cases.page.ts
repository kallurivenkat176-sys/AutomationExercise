import type { Locator,Page } from "@playwright/test";

export class TestCasesPage{

    // Define selectors
    readonly page: Page;
    readonly testCasesHeader: Locator;

    // Init selectors using constructor
    constructor(page: Page)
    {
        this.page = page;
        this.testCasesHeader = page.locator('.row b');
    }

}