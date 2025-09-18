import type { Locator,Page } from "@playwright/test";

export class AccountDeletedPage
{
    // Define selectors
    readonly page: Page;
    readonly accountDeletedText: Locator;
    readonly continueButton: Locator;

    // Init selectors using constructor
    constructor(page:Page)
    {
        this.page = page;
        this.accountDeletedText = page.getByRole('heading', {name : 'Account Deleted!', exact:true});
        this.continueButton = page.getByRole('link', {name : 'Continue'});
    }

}
