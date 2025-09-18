import { When, Then, setDefaultTimeout } from "@cucumber/cucumber";
import { expect } from "@playwright/test";
import { World } from "../support/hooks.ts";
import * as dotenv from 'dotenv';
import { logger } from "../../utils/logger.ts";
import { customClick, customFill } from "../../utils/actionUtils.ts";

dotenv.config();
const BASE_URL = process.env.BASE_URL || 'https://automationexercise.com';
setDefaultTimeout(60 * 1000);

When('I Navigate to url {string}', async function (this: World,string) {
    await this.page.goto(BASE_URL);
    logger.info(`Navigating to ${BASE_URL}`);
    });

Then('I should see the home page successfully', async function (this: World) {
    await expect(this.page).toHaveTitle('Automation Exercise');;
    });

When('I click on Signup Login button', async function (this: World) {
    await customClick(this.poManager.homePage.signUpLoginLink, "SignUp / Login Button");
    });

Then('I should see signUp text header', async function (this: World) {
    await expect(this.poManager.signUpLoginPage.signUpHeader).toBeVisible();  
    });

When('I enter username and email and I click on Signup', async function (this: World) {
    const {userName, userEmail} = this.testData;
    await this.poManager.signUpLoginPage.userSignUp(userName, userEmail);
    console.log(`Entered userName : ${userName} and Entered userEmail : ${userEmail}`)
    });

When('I login with email and password and I click on Login button', async function (this: World) {
    const {userEmail, password} = this.testData;
    await this.poManager.signUpLoginPage.userLogin(userEmail, password);
    console.log(`Entered userEmail : ${userEmail} and Entered password : ${password}`)
    });

Then('I should see login text header', async function (this: World) {
    await expect(this.poManager.signUpLoginPage.loginHeader).toBeVisible();
    });

Then('I should see Logged in as username', async function (this: World) {
    const {userName} = this.testData;
    expect(await this.poManager.homePage.userLoginText.last().textContent()).toContain(userName);
    console.log(`Entered userName : ${userName}`)
    });

When('I click on Products button', async function (this:World) {
    await customClick(this.poManager.homePage.productsLink,"Products Button")
    });

Then('I should navigated to ALL PRODUCTS page successfully', async function (this:World) {
    await expect(this.poManager.productsPage.allProductsHeader).toBeVisible();
    });

Then('I should see Your product has been added to cart', async function (this:World) {
    await expect(this.poManager.productsPage.productAddedHeader).toBeVisible();
    });

When('I Click View Cart button', async function (this:World) {
    await customClick(this.poManager.productsPage.viewCartLink, "View Cart Button")
    });

Then('I should landed to product detail page', async function (this:World) {
    await expect(this.poManager.productsPage.productDetail).toBeVisible();
    });

Then('The products list is visible', async function (this:World) {
    await expect(this.poManager.productsPage.productCard.last()).toBeVisible();
    });

When('I Click on View Product of first product', async function (this:World) {
    const {productName} = this.testData;
    console.log(`product name from test data : ${productName}`);
    await this.poManager.productsPage.clickOnViewProduct(productName);
    });

When('I Hover over first product and click Add to cart', async function (this:World) {
    const {product_1} = this.testData;
    await this.poManager.productsPage.clickOnProductAddToCart(product_1.name)
    });

When('I Click Continue Shopping button', async function (this:World) {
    await customClick(this.poManager.productsPage.continueShoppingButton, "Continue Shopping button")
    });

Then('Product added dialog should disappear', async function (this:World) {
    await expect(this.poManager.productsPage.productAddedHeader).not.toBeVisible();
    });