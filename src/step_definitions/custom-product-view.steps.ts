import { When, Then } from "@cucumber/cucumber";
import { World } from "../support/hooks.ts";
import { expect } from "@playwright/test";
import { customClick } from "../../utils/actionUtils.ts";

Then('Verify that categories are visible on left side bar', async function (this:World) {
    await expect(this.poManager.homePage.categoryPanel).toBeVisible();
    });

When('I Click on Women category', async function (this:World) {
    await customClick(this.poManager.homePage.womenCategoryHeader, "Women category");
    });

When('I Click on any category link under Women category', async function (this:World & {randomCategoryText : string}) {
    const randomCategoryText = await this.poManager.homePage.randomClickOnCategories(this.poManager.homePage.womenCategoryList);
    this.randomCategoryText = randomCategoryText;
    });

Then('Verify that category page is displayed and confirm text has category link', async function (this:World & {randomCategoryText : string}) {
    expect(await this.poManager.productsPage.productHeader.innerText()).toContain(this.randomCategoryText);
    });

When('On left side bar, click on any sub-category link of Men category', async function (this:World) {
    await customClick(this.poManager.homePage.menCategoryHeader, "Men category");
    });

Then('Verify that user is navigated to that category page', async function (this:World) {
    const randomCategoryText = await this.poManager.homePage.randomClickOnCategories(this.poManager.homePage.menCategoryList);
    expect(await this.poManager.productsPage.productHeader.innerText()).toContain(randomCategoryText);
    });


Then('Verify that Brands are visible on left side bar', async function (this:World) {
    await expect(this.poManager.productsPage.brandPanel).toBeVisible();
    });

When('I click on any brand name', async function (this:World & {brandName : string}) {
    const brandName = await this.poManager.homePage.randomClickOnCategories(this.poManager.productsPage.brandList);
    this.brandName = brandName;
    });

Then('Verify that user is navigated to brand page and brand products are displayed', async function (this:World & {brandName : string}) {
    expect(await this.poManager.productsPage.productHeader.innerText()).toContain(this.brandName)
    });

When('On left side bar, click on any other brand link', async function (this:World & {brandName : string}) {
    const brandName = await this.poManager.homePage.randomClickOnCategories(this.poManager.productsPage.brandList);
    this.brandName = brandName;
    });
