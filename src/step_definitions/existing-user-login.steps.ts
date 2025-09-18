import { When, Then } from "@cucumber/cucumber";
import { expect } from "@playwright/test";
import { World } from "../support/hooks.ts";

Then('I should see error text Email Address already exist!', async function (this: World) {
        await expect(this.poManager.signUpLoginPage.signUpErrorText).toBeVisible();
         });