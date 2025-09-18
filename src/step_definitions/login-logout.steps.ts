import { When, Then } from "@cucumber/cucumber";
import { expect } from "@playwright/test";
import { World} from "../support/hooks.ts";
import { customClick } from "../../utils/actionUtils.ts";


When('I click on Logout button', async function (this: World) {
    await expect(this.poManager.homePage.logOutLink).toBeVisible();
    await customClick(this.poManager.homePage.logOutLink, "Logout Button")
    });

  