import { When, Then } from "@cucumber/cucumber";
import { expect } from "@playwright/test";
import { World} from "../support/hooks.ts";
import { customClick, customFill, customSelectOption } from "../../utils/actionUtils.ts";

Then('I should see account info header after signup button click', async function (this: World) {
    await expect(this.poManager.signUpInfoPage.accountInfoHeader).toBeVisible(); 
    });

When('I fill personal details with title,name,password,day,month,year', async function (this: World) {
    const {title, userName, password, day, month, year} = this.testData;
    await this.poManager.signUpInfoPage.selectTitle(title);
    await customFill(this.poManager.signUpInfoPage.nameInput, userName, "userName");
    await customFill(this.poManager.signUpInfoPage.passwordInput, password, "password");
    await customSelectOption(this.poManager.signUpInfoPage.dayInput, day, "Day");
    await customSelectOption(this.poManager.signUpInfoPage.monthInput, month, "Month");
    await customSelectOption(this.poManager.signUpInfoPage.yearInput, year, "Year"); 
    });

When('I select newsletter and offers checkboxes', async function (this: World) {
    await this.poManager.signUpInfoPage.selectNewsLetterCheckbox();
    await expect(this.poManager.signUpInfoPage.newsletterCheckbox).toBeChecked();
    await this.poManager.signUpInfoPage.selectOurPartnersCheckbox();
    await expect(this.poManager.signUpInfoPage.ourpartnersCheckbox).toBeChecked();
    });

When('I fill address information firstname, lastname, company, addressone, addresstwo, country, state, city, zipcode, mobilenumber', async function (this: World) {
    const {firstName,lastName,company,addressOne, addressTwo, country, state,city,zipCode,mobileNumber} = this.testData;
    await customFill(this.poManager.signUpInfoPage.firstNameInput, firstName, "firstName");
    await customFill(this.poManager.signUpInfoPage.lastNameInput, lastName, "lastName");
    await customFill(this.poManager.signUpInfoPage.companyInput, company, "company");
    await customFill(this.poManager.signUpInfoPage.addressOneInput, addressOne, "addressOne");
    await customFill(this.poManager.signUpInfoPage.addressTwoInput, addressTwo, "addressTwo");
    await customSelectOption(this.poManager.signUpInfoPage.countryInput, country, "country");
    await customFill(this.poManager.signUpInfoPage.stateInput, state, "state");
    await customFill(this.poManager.signUpInfoPage.cityInput, city, "city");
    await customFill(this.poManager.signUpInfoPage.zipCodeInput, zipCode, "zipcode");
    await customFill(this.poManager.signUpInfoPage.mobileNumberInput, mobileNumber, "mobilenumber");
    });

When('I click on Create Account button', async function (this: World) {
    await customClick(this.poManager.signUpInfoPage.createAccountButton, "Create Account Button");
    });

Then('I should see account status', async function (this: World) {
    await expect(this.poManager.accountCreatedPage.accountCreatedText).toBeVisible();
    });

When('I click on Continue button after account creation', async function (this: World) {
    await customClick(this.poManager.accountCreatedPage.continueButton, "Continue Button");
    });

When('I click on Delete Account', async function (this: World) {
    await customClick(this.poManager.homePage.deleteAccountLink, "Delete Account Button");
    });

Then('I should see account status as deleted', async function (this: World) {
    await expect(this.poManager.accountDeletedPage.accountDeletedText).toBeVisible();
    });

When('I click on Continue button after account deletion', async function (this:World) {
    await customClick(this.poManager.accountDeletedPage.continueButton, "Continue Button");
    });

Then('I should see home page', async function (this:World) {
    await expect(this.page).toHaveTitle('Automation Exercise');
    });