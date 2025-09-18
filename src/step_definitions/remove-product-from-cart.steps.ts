import { When, Then } from "@cucumber/cucumber";
import { customClick } from "../../utils/actionUtils.ts";
import { World } from "../support/hooks.ts";
import { expect } from "playwright/test";

When('I Click on Cart button', async function (this:World) {
    await customClick(this.poManager.homePage.cartLink, "Cart button from Home page")
    });

Then('Verify that cart page is displayed', async function (this:World) {
    await expect(this.poManager.cartPage.productItemRow.first()).toBeVisible();
    });

When('I Click X button corresponding to particular product', async function (this:World) {
    await customClick(this.poManager.cartPage.productDeleteIcon, 'Delete button from Cart');
    });

Then('Verify that product is removed from the cart', async function (this:World) {
    const {productName} = this.testData;
    await expect(this.poManager.cartPage.productItemRow.first()).not.toBeVisible();
    });