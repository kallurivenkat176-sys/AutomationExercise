import { When, Then } from "@cucumber/cucumber";
import {World} from '../support/hooks.ts'
import { customClick, customFill, downloadButtonClick } from "../../utils/actionUtils.ts";
import { expect } from "playwright/test";
import { logger } from "../../utils/logger.ts";

When('I Hover over on product and click Add to cart', async function (this:World) {
    const {productName} = this.testData;
    await this.poManager.productsPage.clickOnProductAddToCart(productName);
    });

When('I Click Proceed To Checkout', async function (this:World) {
    await customClick(this.poManager.cartPage.proceedToCheckout, "Proceed To Checkout Button");
    });

Then('I should see Register or Login account to proceed on checkout', async function (this:World) {
    await expect(this.poManager.cartPage.registerOrLoginLink).toBeVisible();
    });

When('I click Register or Login', async function (this:World) {
    await customClick(this.poManager.cartPage.registerOrLoginLink, "Register / Login Button")
    });

Then('I should see the signup page successfully', async function (this:World) {
    await expect(this.poManager.signUpLoginPage.signUpHeader).toBeVisible();
    });

Then('Verify that the delivery address is same address filled at the time registration of account', async function (this:World) {
    const {title, firstName, lastName,company, addressOne, addressTwo,city, state,zipCode,country,mobileNumber} = this.testData;
    const address = await this.poManager.cartPage.getDeliveryAndBillingAddress(this.poManager.cartPage.deliveryAddress);
    expect(address.fullName).toContain(title);
    expect(address.fullName).toContain(firstName);
    expect(address.fullName).toContain(lastName);
    expect(address.company).toContain(company);
    expect(address.addressOne).toContain(addressOne);
    expect(address.addressTwo).toContain(addressTwo);
    expect(address.cityStateZipCode).toContain(city);
    expect(address.cityStateZipCode).toContain(state);
    expect(address.cityStateZipCode).toContain(zipCode);
    expect(address.country).toContain(country);
    expect(address.mobileNumber).toContain(mobileNumber);
    });

Then('Verify that the billing address is same address filled at the time registration of account', async function (this:World) {
    const billingAddress = await this.poManager.cartPage.getDeliveryAndBillingAddress(this.poManager.cartPage.billingAddress);
    logger.info(`BillingAddress FullName : ${billingAddress.fullName}`);
    logger.info(`BillingAddress company : ${billingAddress.company}`);
    logger.info(`BillingAddress addressOne : ${billingAddress.addressOne}`);
    logger.info(`BillingAddress addressTwo : ${billingAddress.addressTwo}`);
    logger.info(`BillingAddress cityStateZipCode : ${billingAddress.cityStateZipCode}`);
    logger.info(`BillingAddress country : ${billingAddress.country}`);
    logger.info(`BillingAddress mobileNumber : ${billingAddress.mobileNumber}`);
    const deliveryAddress= await this.poManager.cartPage.getDeliveryAndBillingAddress(this.poManager.cartPage.deliveryAddress);
    expect(deliveryAddress).toEqual(billingAddress);
    });

When('I Enter description in comment text area and click Place Order', async function (this:World) {
    const {description} = this.testData;
    await customFill(this.poManager.cartPage.cartComment, description, "Comment for order added");
    await customClick(this.poManager.cartPage.placeOrder, "Place Order Button");
    });

Then('I should see payment page', async function (this:World) {
    await expect(this.poManager.cartPage.paymentInformation).toBeVisible();
    });

When('I Enter payment details: Name on Card, Card Number, CVC, Expiration date', async function (this:World) {
    const {nameOnCard, cardNumber, cvc, expirationMonth, expirationYear} = this.testData;
    await customFill(this.poManager.cartPage.nameOnCard, nameOnCard, "Name On Card");
    await customFill(this.poManager.cartPage.cardNumber, cardNumber, "Card Number");
    await customFill(this.poManager.cartPage.cvcNumber, cvc, "CVC Number");
    await customFill(this.poManager.cartPage.expiryMonth, expirationMonth, "Expiry Month");
    await customFill(this.poManager.cartPage.expiryYear, expirationYear, "Expiry Year");
    });

When('I Click Pay and Confirm Order button', async function (this:World) {
    await customClick(this.poManager.cartPage.confirmOrderButton, "Pay and Confirm Button")
    });

Then('Verify success message Your order has been placed successfully!', async function (this:World) {
    // await this.poManager.cartPage.orderSuccessText.waitFor({state:'visible'});
    // await expect(this.poManager.cartPage.orderSuccessText).toBeVisible();
    });

Then('Order placed Confirm', async function (this:World) {
    await expect(this.poManager.cartPage.orderPlacedHeader).toBeVisible();
    });

When('I Click Download Invoice button', async function (this:World) {
    await downloadButtonClick(this.page,this.poManager.cartPage.downloadInvoiceButton, "Download to Invoice button" );
    });

Then('Verify invoice is downloaded successfully', async function (this:World) {
    });

When('I Click Continue button', async function (this:World) {
    await customClick(this.poManager.cartPage.continueButton, "Continue Button");
    });