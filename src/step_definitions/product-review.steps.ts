import { When, Then } from "@cucumber/cucumber";
import { expect } from "playwright/test";
import { World } from "../support/hooks.ts";
import {customFill, customClick} from "../../utils/actionUtils.ts"


Then('Verify Write Your Review is visible', async function (this:World) {
    await expect(this.poManager.productsPage.writeReviewHeader).toBeVisible();
    });

When('I enter name, email and review', async function (this:World) {
    const {userName, emailAddress, reviewText} = this.testData;
    await customFill(this.poManager.productsPage.nameForReview, userName,"reviewer name");
    await customFill(this.poManager.productsPage.emailForReview, emailAddress, "reviewer email");
    await customFill(this.poManager.productsPage.messageForReview, reviewText, "review message");
    });

When('I click Submit button', async function (this:World) {
    await customClick(this.poManager.productsPage.reviewSubmitButton, "Review Submit button ")
    });

Then('Verify success message Thank you for your review', async function (this:World) {
    await expect(this.poManager.productsPage.reviewSuccessText).toBeVisible();
    });