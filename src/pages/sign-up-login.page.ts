import type { Locator,Page } from "@playwright/test";

export class SignUpLoginPage{

    //Define selectors
    readonly page: Page;
    readonly loginHeader : Locator;
    readonly loginEmailAddress: Locator;
    readonly loginPassword: Locator;
    readonly loginButton: Locator;
    readonly signUpHeader: Locator;
    readonly signUpName: Locator;
    readonly signUpEmailAddress: Locator;
    readonly signUpButton: Locator;
    readonly loginErrorText: Locator;
    readonly signUpErrorText: Locator;

    // Init selectors using constructor
    constructor(page:Page){
        this.page = page;
        this.loginHeader = page.getByRole('heading', { name : 'Login to your account'});
        this.loginEmailAddress = page.locator('[data-qa="login-email"]');
        this.loginPassword = page.getByPlaceholder('Password');
        this.loginButton = page.getByRole('button', { name : 'Login'});
        this.signUpHeader = page.getByRole('heading', { name : 'New User Signup!'});
        this.signUpEmailAddress = page.locator('[data-qa="signup-email"]');
        this.signUpName = page.getByPlaceholder('Name');
        this.signUpButton = page.getByRole('button', { name : 'Signup'});
        this.loginErrorText = page.locator('p',{hasText : 'Your email or password is incorrect!'});
        this.signUpErrorText = page.locator('p',{hasText : 'Email Address already exist!'});
    }

    // signup and login methods
    async userLogin(userEmail:string, userPassword:string){
        await this.loginEmailAddress.fill(userEmail);
        await this.loginPassword.fill(userPassword);
        await this.loginButton.click();
    }

    async userSignUp(userName:string, userEmail:string){
        await this.signUpName.fill(userName);
        await this.signUpEmailAddress.fill(userEmail);
        await this.signUpButton.click();
    }
}
