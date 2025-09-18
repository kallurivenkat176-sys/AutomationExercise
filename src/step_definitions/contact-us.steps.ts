import { When, Then } from "@cucumber/cucumber";
import { expect } from "@playwright/test";
import { World } from "../support/hooks.ts";
import { customClick, customFileUpload, customFill } from "../../utils/actionUtils.ts";


When('I click on Contact us link', async function (this : World) {
    await customClick(this.poManager.homePage.contactUsLink, "ContactUs Link Button");
    });

Then('I should see Get In Touch header text', async function (this : World) {    
    await this.page.waitForTimeout(3000);
    await expect(this.poManager.contactUsPage.getInTouchheader).toBeVisible();
    });

When('I fill userName, userEmail, subject, message and upload file from filePath', async function (this : World) {
    const {userName, userEmail, subject, message, filePath} = this.testData;
    await customFill(this.poManager.contactUsPage.nameInput, userName, "userName");
    await customFill(this.poManager.contactUsPage.emailInput, userEmail, "userEmail");
    await customFill(this.poManager.contactUsPage.subjectInput, subject, "subject");
    await customFill(this.poManager.contactUsPage.messageInput, message, "message");
    await customFileUpload(this.poManager.contactUsPage.fileUpload, filePath, "file upload on contact us")
});

When('I click on Submit button', async function (this : World) {
    this.page.on('dialog', async (dialog) => {
    expect(dialog.message()).toBe('Press OK to proceed!');
    await dialog.accept();
    });
    await customClick(this.poManager.contactUsPage.submitButton, "Submit Button");
    });

Then('I should see dialog popUp to proceed and I click on proceed to ok button', async function (this : World) {
    
    });

Then('I should see Success! Your details have been submitted successfully', async function (this : World) {
    await expect(this.poManager.contactUsPage.successMessage).toBeVisible();
    });

When('I click on Home button', async function (this : World) {
    await customClick(this.poManager.contactUsPage.homeButton,"Home Button after success text appear")
    });

Then('I should land on home page successfully', async function (this : World) {
    await expect(this.page).toHaveTitle('Automation Exercise');
    });