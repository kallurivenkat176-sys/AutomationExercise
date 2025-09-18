import { When, Then } from "@cucumber/cucumber";
import { World } from "../support/hooks.ts";
import { expect } from "playwright/test";
import { customClick, customFill } from "../../utils/actionUtils.ts";

When('I Click View Product for any product on home page', async function (this:World) {
    const {productName} = this.testData;
    await this.poManager.productsPage.clickOnViewProduct(productName);
    });

When('I Increase quantity to {int}', async function (this:World, qty) {
    const {quantity} = this.testData;
    await customFill(this.poManager.productsPage.quantityInput, quantity , "quantity")
    });

When('I Click Add to cart button', async function (this:World) {
    await customClick(this.poManager.productsPage.addToCartButton, "Add To Cart Button");
    });

Then('Verify that product is displayed in cart page with exact quantity', async function (this:World) {
    const {productName, quantity} = this.testData;
    expect(await this.poManager.cartPage.productNameOnCart.innerText()).toEqual(productName);
    expect(await this.poManager.cartPage.productQuantity.innerText()).toEqual(quantity);
    });