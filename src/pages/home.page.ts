import type { Locator, Page } from "@playwright/test";
import { logger } from "../../utils/logger.ts";

export class HomePage{

    //Define selectors
    readonly page: Page;
    readonly homeLink: Locator;
    readonly productsLink: Locator;
    readonly cartLink: Locator;
    readonly signUpLoginLink: Locator;
    readonly testCasesLink: Locator;
    readonly apiTestingLink: Locator;
    readonly videoTutorialsLink: Locator;
    readonly contactUsLink: Locator;
    readonly logOutLink: Locator;
    readonly deleteAccountLink: Locator;
    readonly userLoginText: Locator;
    readonly subscriptionEmail : Locator;
    readonly subscribeButton : Locator;
    readonly subscriptionSuccessText : Locator;
    readonly viewProductIcon : Locator;
    readonly categoryHeader : Locator;
    readonly womenCategoryHeader:Locator;
    readonly womenCategoryList : Locator;
    readonly menCategoryHeader : Locator;
    readonly menCategoryList : Locator;
    readonly kidsCategoryHeader : Locator;
    readonly categoryPanel : Locator;
    readonly subscriptionText : Locator;
    readonly scrollUpIcon : Locator;
    readonly headerText : Locator;

    // Init selectors using constructor

    constructor(page:Page)
    {
        this.page = page;
        this.homeLink = page.getByRole('link',{name : ' Home'});
        this.productsLink = page.getByRole('link',{name : ' Products'});
        this.cartLink = page.getByRole('link',{name : ' Cart'});
        this.signUpLoginLink = page.getByRole('link',{name : ' Signup / Login'});
        this.testCasesLink = page.getByRole('link',{name : ' Test Cases'});
        this.apiTestingLink = page.getByRole('link',{name : ' API Testing'});
        this.videoTutorialsLink = page.getByRole('link',{name : ' Video Tutorials'});
        this.contactUsLink = page.getByRole('link',{name : ' Contact us'});
        this.logOutLink = page.getByRole('link',{name : ' Logout'});
        this.deleteAccountLink = page.getByRole('link', {name : ' Delete Account'});
        this.userLoginText = page.locator('.navbar-nav li');
        this.subscriptionEmail = page.locator('#susbscribe_email');
        this.subscribeButton = page.locator('#subscribe');
        this.subscriptionSuccessText = page.locator('text=You have been successfully subscribed!');
        this.viewProductIcon = page.getByRole('link', {name : 'View Product'});
        this.categoryHeader = page.getByRole('heading', {name : 'Category'});
        this.womenCategoryHeader = page.getByRole('link', {name :'Women'});
        this.womenCategoryList = page.locator('#Women ul li a');
        this.menCategoryHeader = page.locator('a[href="#Men"]');
        this.menCategoryList = page.locator('#Men ul li a');        
        this.kidsCategoryHeader = page.getByRole('link', {name :'Kids'});
        this.categoryPanel = page.locator('.left-sidebar');
        this.subscriptionText = page.getByRole('heading', {name : 'Subscription'});
        this.scrollUpIcon = page.locator('#scrollUp');
        this.headerText = page.getByRole('heading', {name : 'Full-Fledged practice website for Automation Engineers'});
    }

    // Homepage methods

    async randomClickOnCategories(locator : Locator){
        const categoryList = await locator.allInnerTexts();
        const randomIndex = Math.floor(Math.random() * categoryList.length);
        console.log(`randomIndex`+randomIndex)
        const randomCategory = categoryList[randomIndex].replace(/\(\d+\)/g,'').trim();

        logger.info(`Clicking on random category "${randomCategory}"`);
        await locator.filter({hasText : `${randomCategory}`}).click();      
        await this.page.waitForTimeout(3000);  
        return randomCategory;
    }

}
