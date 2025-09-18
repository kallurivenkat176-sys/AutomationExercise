import { When, Then } from "@cucumber/cucumber";
import { expect } from "@playwright/test";
import { World } from "../support/hooks.ts";
import { customClick, customFill } from "../../utils/actionUtils.ts";

When('I enter product name in search input and click search button', async function (this:World & {productSearchName : string}) {
    const productSearchName = await this.poManager.productsPage.randomProductsSelection(this.poManager.productsPage.productCardTexts);
    this.productSearchName = productSearchName;
    await customFill(this.poManager.productsPage.productSearchInput, productSearchName, "Product search input")
    await customClick(this.poManager.productsPage.productSearchButton, "Product search button")
    });

Then('Verify SEARCHED PRODUCT is visible', async function (this:World) {
    await this.page.waitForTimeout(2000);
    await expect(this.poManager.productsPage.searchedProductHeader).toBeVisible();
    await expect(this.poManager.productsPage.searchedList.first()).toBeVisible();
    });

Then('Verify all the products related to search are visible', async function (this:World & {productSearchName : string}) {
    const productSearchName = await this.poManager.productsPage.randomProductsSelection(this.poManager.productsPage.productCardTexts);
    await this.poManager.productsPage.verifySearchListProducts(productSearchName);
    });

When('I add those products to cart', async function (this:World & {productSearchName : string}) {
    await this.poManager.productsPage.clickOnProductAddToCart(this.productSearchName);
    });

When('I click Cart button', async function (this:World) {
    await customClick(this.poManager.productsPage.viewCartLink, "View Cart");
    });

Then('Verify that products are visible in cart', async function (this:World & {productSearchName : string}) {
    await expect(this.poManager.cartPage.productNameOnCart).toContainText(this.productSearchName);
    });

When('I Click Signup or Login button and submit login details', async function (this:World) {
    const {userEmail, password} =this.testData;
    await customClick(this.poManager.homePage.signUpLoginLink, "Login button");
    await this.poManager.signUpLoginPage.userLogin(userEmail, password);
    });

When('Again, go to Cart page', async function (this:World) {
    await customClick(this.poManager.homePage.cartLink, "Cart Button from Homepage");
    });

Then('Verify that those products are visible in cart after login as well', async function (this:World) {

    });