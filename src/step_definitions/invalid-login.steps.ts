import { Given, When, Then, BeforeAll, AfterAll } from "@cucumber/cucumber";
import { expect } from "@playwright/test";
import { World } from "../support/hooks.ts";


Then('I should see error text like Your email or password is incorrect!', async function (this: World) {
    await expect(this.poManager.signUpLoginPage.loginErrorText).toBeVisible();
    });