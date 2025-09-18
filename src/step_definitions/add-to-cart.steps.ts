import { When, Then } from "@cucumber/cucumber";
import { World } from "../support/hooks.ts";
import { expect } from "playwright/test";

When('I Hover over second product and click Add to cart', async function (this:World) {
    const {product_2} = this.testData;
    await this.poManager.productsPage.clickOnProductAddToCart(product_2.name)
    });

Then('Verify both products are added to Cart', async function (this:World) {
    const {product_1, product_2} = this.testData;
    const productNames = [product_1, product_2]
        for(const productName of productNames)
        {
            await this.poManager.cartPage.verifyAddedProductInCart(productName.name);
        }
    });

Then('Verify their prices, quantity and total price', async function (this:World) {
    const {product_1, product_2} = this.testData;
    const productNames = [product_1, product_2]
    for(const productName of productNames)
    {
        const productsDetails = await this.poManager.cartPage.getProducDetailsOnCart(productName.name);
        expect(productsDetails).toEqual(productName)
    }

    });