import type { Locator, Page } from "@playwright/test";

export class scrollUntilVisibile{

    private page : Page;
    private maxScrolls : number;

    constructor(page:Page, maxScrolls : number =10){
        this.page = page;
        this.maxScrolls = maxScrolls;
    }

    async scrollTo(locator : Locator) : Promise<void>{
    for (let i = 0; i <= this.maxScrolls; i++) {
        if (await locator.isVisible()) {
            return ;
        }       
        await locator.page().evaluate(()=>{
            window.scrollBy(0, window.innerHeight)
        });
        await locator.page().waitForTimeout(300);
    }
        throw new Error ('Element is not visible after scrolling');
    }
}