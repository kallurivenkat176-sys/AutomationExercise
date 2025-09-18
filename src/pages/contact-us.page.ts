import type { Locator,Page } from "@playwright/test";
import { customClick } from "../../utils/actionUtils.ts";

export class ContactUsPage{

    // Define selectors
    readonly page: Page;
    readonly getInTouchheader: Locator;
    readonly nameInput: Locator;
    readonly emailInput: Locator;
    readonly subjectInput: Locator;
    readonly messageInput: Locator;
    readonly fileUpload: Locator;
    readonly submitButton: Locator;
    readonly successMessage: Locator;
    readonly homeButton: Locator;

    // Init selectors using constructor
    constructor(page:Page)
    {
        this.page = page;
        this.getInTouchheader = page.getByRole('heading', { name : 'Get In Touch'});
        this.nameInput = page.getByPlaceholder('Name');
        this.emailInput = page.getByPlaceholder('Email',{exact : true});
        this.subjectInput = page.getByPlaceholder('Subject');
        this.messageInput = page.getByPlaceholder('Your Message Here');
        this.fileUpload = page.locator('[name="upload_file"]');
        this.submitButton = page.getByRole('button', {name : 'Submit'});
        this.successMessage = page.locator('.status.alert.alert-success');
        this.homeButton = page.locator('.btn-success');
    }

    async clickandUploadFile(filePath:string){
        await this.fileUpload.setInputFiles(filePath);
    }

}
