import { When, Then } from "@cucumber/cucumber";
import { World } from "../support/hooks.ts";
import { expect } from "playwright/test";
import { customClick, customFill } from "../../utils/actionUtils.ts";

When('I scroll down to the homepage footer', async function (this:World) {
    await this.poManager.scrollUtil.scrollTo(this.poManager.homePage.subscriptionEmail);
    });

Then('I should see the text SUBSCRIPTION on homepage', async function (this:World) {
    await expect(this.poManager.homePage.subscriptionEmail).toBeVisible();
    });

When('I enter my email address and click the subscribe button on homepage', async function (this:World) {
    const {subscribeEmail} = this.testData;
    await customFill(this.poManager.homePage.subscriptionEmail, subscribeEmail, "subscribeEmail");
    await customClick(this.poManager.homePage.subscribeButton, "Subscribe Button");
    });

Then('I should see the success message on homepage footer like You have been successfully subscribed!', async function (this:World) {
    await expect(this.poManager.homePage.subscriptionSuccessText).toBeVisible();
    });

When('I click the Cart button', async function (this:World) {
    await this.poManager.scrollUtil.scrollTo(this.poManager.homePage.cartLink);
    await customClick(this.poManager.homePage.cartLink, "Cart Link Button")
    await expect(this.poManager.cartPage.cartInfo).toBeVisible();
    });

When('I scroll down to the cartpage footer', async function (this:World) {
    await this.poManager.scrollUtil.scrollTo(this.poManager.cartPage.subscriptionEmail);
    });

Then('I should see the text SUBSCRIPTION on cartpage', async function (this:World) {
    await expect(this.poManager.cartPage.subscriptionEmail).toBeVisible();
    });

When('I enter my email address and click the subscribe button on cartpage', async function (this:World) {
    const {subscribeEmail} = this.testData;
    await customFill(this.poManager.cartPage.subscriptionEmail, subscribeEmail, "subscribeEmail");
    await customClick(this.poManager.cartPage.subscribeButton, "Subscribe Button");
    });

Then('I should see the success message on cartpage footer like You have been successfully subscribed!', async function (this:World) {
    await expect(this.poManager.cartPage.subscriptionSuccessText).toBeVisible();
    });