import { When, Then } from "@cucumber/cucumber";
import { World } from "../support/hooks.ts";
import { expect } from "playwright/test";
import { customClick } from "../../utils/actionUtils.ts";

When('I scroll down page to bottom', async function (this:World) {
    await this.page.evaluate(()=> window.scrollTo(0, document.body.scrollHeight));
    });

Then('Verify SUBSCRIPTION is visible', async function (this:World) {
    await expect(this.poManager.homePage.subscriptionText).toBeVisible();
    });

When('I click on arrow at bottom right side to move upward', async function (this:World) {
    await customClick(this.poManager.homePage.scrollUpIcon, "Scroll button icon");
    });

When('I scroll up page to top', async function (this:World) {
    await this.page.evaluate(()=> window.scrollTo(0,0));
    });

Then('Verify that page is scrolled up and Full-Fledged practice website for Automation Engineers text is visible on screen', async function (this:World) {
    await expect(this.poManager.homePage.headerText.first()).toBeVisible();
    });

When('I click on Test Cases button', async function (this:World) {
    await customClick(this.poManager.homePage.testCasesLink.first(), "TestCases Button")
    });

Then('Verify user is navigated to test cases page successfully', async function (this:World) {
    await expect(this.poManager.testCasesPage.testCasesHeader).toBeVisible();
    });