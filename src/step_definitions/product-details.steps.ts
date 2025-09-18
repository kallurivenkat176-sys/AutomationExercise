import { When, Then } from "@cucumber/cucumber";
import { World } from "../support/hooks.ts";
import { expect } from "playwright/test";

Then('Verify the product details like product name, category, price, availability, condition, brand are visible', async function (this:World) {
    await this.poManager.productsPage.verifyProductDetails();
    });