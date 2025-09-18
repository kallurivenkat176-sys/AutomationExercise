import type { Locator,Page } from "@playwright/test";

export class AccountCreatedPage
{
    // Define selectors
    readonly page: Page;
    readonly accountCreatedText: Locator;
    readonly continueButton: Locator;

    // Init selectors using constructor
    constructor(page:Page)
    {
        this.page = page;
        this.accountCreatedText = page.getByRole('heading', {name : 'Account Created!', exact:true});
        this.continueButton = page.getByRole('link', {name : 'Continue'});
    }

}
