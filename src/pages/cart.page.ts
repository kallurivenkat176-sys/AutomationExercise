import test, {expect, type Locator, type Page } from "@playwright/test";
import { logger } from "../../utils/logger.ts";
import {World} from '../support/hooks.ts'

export class CartPage{

    readonly page : Page;
    readonly subscriptionEmail : Locator;
    readonly subscribeButton : Locator;
    readonly subscriptionSuccessText : Locator;
    readonly cartInfo : Locator;
    readonly homeButtonOnCart : Locator;
    readonly checkoutButton : Locator;
    readonly productNameOnCart : Locator;
    readonly productPriceOnCart : Locator;
    readonly productItemRow: Locator;
    readonly productQuantity: Locator;
    readonly productTotalPrice : Locator;
    readonly productDeleteIcon : Locator;
    readonly registerOrLoginLink : Locator;
    readonly proceedToCheckout : Locator;
    readonly deliveryAddress : Locator;
    readonly billingAddress : Locator;
    readonly cartComment : Locator;
    readonly placeOrder : Locator;
    readonly paymentInformation : Locator;
    readonly nameOnCard : Locator;
    readonly cardNumber : Locator;
    readonly cvcNumber : Locator;
    readonly expiryMonth : Locator;
    readonly expiryYear : Locator;
    readonly confirmOrderButton : Locator;
    readonly orderSuccessText : Locator;
    readonly downloadInvoiceButton : Locator;
    readonly orderPlacedHeader: Locator;
    readonly continueButton : Locator;

    // Init selectors using constructor
    constructor(page : Page){
        this.page = page;
        this.subscriptionEmail = page.locator('#susbscribe_email');
        this.subscribeButton = page.locator('#subscribe');
        this.subscriptionSuccessText = page.locator('text=You have been successfully subscribed!');
        this.cartInfo = page.locator('#cart_info');
        this.homeButtonOnCart = page.locator('.breadcrumbs a')
        this.checkoutButton = page.getByRole('link', { name : 'Proceed To Checkout'});
        this.productNameOnCart = page.locator('.cart_description h4');
        this.productPriceOnCart = page.locator('.cart_price p');
        this.productQuantity = page.locator('.cart_quantity button');
        this.productItemRow = page.locator('tbody tr');
        this.productTotalPrice = page.locator('.cart_total p');
        this.productDeleteIcon = page.locator('.cart_quantity_delete');
        this.registerOrLoginLink = page.getByRole('link', {name : 'Register / Login'});
        this.proceedToCheckout = page.getByText('Proceed To Checkout', {exact : true});
        this.deliveryAddress = page.locator('#address_delivery li');
        this.billingAddress = page.locator('#address_invoice li');
        this.cartComment = page.locator('textarea[name="message"]');
        this.placeOrder = page.getByRole('link', {name : 'Place Order'});
        this.paymentInformation = page.locator('.payment-information');
        this.nameOnCard = page.locator('[data-qa="name-on-card"]');
        this.cardNumber = page.locator('[data-qa="card-number"]');
        this.cvcNumber = page.locator('[data-qa="cvc"]');
        this.expiryMonth = page.locator('[data-qa="expiry-month"]');
        this.expiryYear = page.locator('[data-qa="expiry-year"]');
        this.confirmOrderButton = page.getByRole('button', { name : 'Pay and Confirm Order'});
        this.orderSuccessText = page.locator('text="Your order has been placed successfully!"');
        this.downloadInvoiceButton = page.getByRole('link', {name :'Download Invoice'});
        this.orderPlacedHeader = page.locator('[data-qa="order-placed"]');
        this.continueButton = page.locator('[data-qa="continue-button"]');
    }

    async cartInfoVisible(){
        return expect(await this.cartInfo.isVisible()).toBeTruthy();
    }

    async verifyAddedProductInCart(productName : string){
        await expect(this.page.locator(`text=${productName}`)).toBeVisible();
        logger.info(`Added product "${productName}" is visible in cart`)
    }

    async getProducDetailsOnCart(productName : string){
        const produtRowCountOnCart = await this.productItemRow.count();
        for (let i = 0; i < produtRowCountOnCart; i++) {
            if((await this.productNameOnCart.nth(i).innerText()).includes(productName))
            {
                logger.info(`Product name : "${await this.productNameOnCart.nth(i).innerText()}"`);
                logger.info(`Product price : "${await this.productPriceOnCart.nth(i).innerText()}"`);
                logger.info(`Product quantity : "${await this.productQuantity.nth(i).innerText()}"`);
                logger.info(`Product total price : "${await this.productTotalPrice.nth(i).innerText()}"`);
                return {"name":await this.productNameOnCart.nth(i).innerText(),
                    "price" : await this.productPriceOnCart.nth(i).innerText(),
                    "quantity" : await this.productQuantity.nth(i).innerText(),
                    "totalPrice" : await this.productTotalPrice.nth(i).innerText()
                };
            }            
        }
    }

    async getDeliveryAndBillingAddress(locator : Locator){
        const deliveryAddressText = await locator.allInnerTexts();
        const address = deliveryAddressText.slice(1);
        const [fullName, company, addressOne,addressTwo,cityStateZipCode,country,mobileNumber] = address;
        const deliveryAddressObject ={
            fullName : fullName.trim(),
            company : company.trim(),
            addressOne : addressOne.trim(),
            addressTwo : addressTwo.trim(),
            cityStateZipCode : cityStateZipCode.trim(),
            country : country.trim(),
            mobileNumber : mobileNumber.trim()
        };
        return deliveryAddressObject;
    }

}