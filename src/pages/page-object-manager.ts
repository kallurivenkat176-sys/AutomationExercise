import { HomePage } from "./home.page.ts";
import { SignUpLoginPage } from "./sign-up-login.page.ts";
import { SignUpInfoPage } from "./sign-up-info.page.ts";
import type { Page } from "@playwright/test";
import { AccountCreatedPage } from "./account-create.page.ts";
import { AccountDeletedPage } from "./account-delete.page.ts";
import { ContactUsPage } from "./contact-us.page.ts";
import { TestCasesPage } from "./test-cases.page.ts";
import { ProductsPage } from "./products.page.ts";
import { CartPage } from "./cart.page.ts";
import { scrollUntilVisibile } from "../../utils/scrollUtil.ts";

export class POManager
{
    homePage : HomePage;
    signUpLoginPage : SignUpLoginPage;
    signUpInfoPage : SignUpInfoPage;
    accountCreatedPage : AccountCreatedPage;
    accountDeletedPage : AccountDeletedPage;
    contactUsPage : ContactUsPage;
    testCasesPage : TestCasesPage;
    productsPage : ProductsPage;
    cartPage : CartPage;
    scrollUtil : scrollUntilVisibile;
    page : Page;

    constructor(page:Page)
    {
        this.page = page;
        this.homePage = new HomePage(this.page);
        this.signUpLoginPage = new SignUpLoginPage(this.page);
        this.signUpInfoPage = new SignUpInfoPage(this.page);
        this.accountCreatedPage = new AccountCreatedPage(this.page);
        this.accountDeletedPage = new AccountDeletedPage(this.page);
        this.contactUsPage = new ContactUsPage(this.page);
        this.testCasesPage = new TestCasesPage(this.page);
        this.productsPage = new ProductsPage(this.page);
        this.cartPage = new CartPage(this.page);
        this.scrollUtil = new scrollUntilVisibile(this.page);
    }

    getHomePage(){
        return this.homePage;
    }

    getSignUpLoginPage(){
        return this.signUpLoginPage;
    }

    getSignUpInfoPage(){
        return this.signUpInfoPage;
    }

    getAccountCreatedPage(){
        return this.accountCreatedPage;
    }

    getAccountDeletedPage(){
        return this.accountDeletedPage;
    }

    getContactUsPage(){
        return this.contactUsPage;
    }

    getTestCasesPage(){
        return this.testCasesPage;
    }

    getCartPage(){
        return this.cartPage;
    }
}
