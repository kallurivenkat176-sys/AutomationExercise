import type { Locator,Page } from "@playwright/test";


export class SignUpInfoPage{

    // Define selectors
    readonly page: Page;
    readonly accountInfoHeader: Locator;
    readonly mrTitle: Locator;
    readonly mrsTitle: Locator;
    readonly nameInput: Locator;
    readonly passwordInput: Locator;
    readonly dayInput: Locator;
    readonly monthInput: Locator;
    readonly yearInput: Locator;
    readonly newsletterCheckbox: Locator;
    readonly ourpartnersCheckbox: Locator;
    readonly firstNameInput: Locator;
    readonly lastNameInput: Locator;
    readonly companyInput: Locator;
    readonly addressOneInput: Locator;
    readonly addressTwoInput: Locator;
    readonly countryInput: Locator;
    readonly stateInput: Locator;
    readonly cityInput: Locator;
    readonly zipCodeInput: Locator;
    readonly mobileNumberInput: Locator;
    readonly createAccountButton: Locator;

    // Init selectors using constructor
    constructor(page:Page){
        this.page = page;
        this.accountInfoHeader = page.getByRole('heading',{name : 'Enter Account Information'});
        this.mrTitle = page.getByRole('radio', {name : 'Mr.'});
        this.mrsTitle = page.getByRole('radio', {name : 'Mrs.'});
        this.nameInput = page.locator('#name');
        this.passwordInput = page.locator('#password');
        this.dayInput = page.locator('#days');
        this.monthInput = page.locator('#months');
        this.yearInput = page.locator('#years');
        this.newsletterCheckbox = page.getByLabel('Sign up for our newsletter!');
        this.ourpartnersCheckbox = page.getByLabel('Receive special offers from our partners!');
        this.firstNameInput = page.locator('#first_name');
        this.lastNameInput = page.locator('#last_name');
        this.companyInput = page.locator('#company');
        this.addressOneInput = page.locator('#address1');
        this.addressTwoInput = page.locator('#address2');
        this.countryInput = page.locator('#country');
        this.stateInput = page.locator('#state');
        this.cityInput = page.locator('#city');
        this.zipCodeInput = page.locator('#zipcode');
        this.mobileNumberInput = page.locator('#mobile_number');
        this.createAccountButton = page.getByRole('button', {name : 'Create Account'});
    }

    async selectTitle(titleText: 'Mr.' | 'Mrs.') {
    const label = this.page.locator('label', { hasText: titleText });
    const radioInput = label.locator('input[type="radio"]');
    await radioInput.check();
    }
 

    async selectNewsLetterCheckbox(){
        await this.newsletterCheckbox.check();
    }

    async selectOurPartnersCheckbox(){
        await this.ourpartnersCheckbox.check();
    }

}
