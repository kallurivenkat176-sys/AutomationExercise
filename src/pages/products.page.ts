import { expect, type Locator,type Page } from "@playwright/test";
import { logger } from "../../utils/logger.ts";

export class ProductsPage{

    // Define selectors
    readonly page: Page;
    readonly allProductsHeader: Locator;
    readonly productSearchInput : Locator;
    readonly productSearchButton : Locator;
    readonly viewProductIcon: Locator;
    readonly productDetail: Locator;
    readonly productInformation: Locator;
    readonly searchedProductHeader: Locator;
    readonly productCard: Locator;
    readonly productCardTexts : Locator;
    readonly searchedList: Locator;
    readonly productNames : Locator;
    readonly productOverLayAddToCart : Locator;
    readonly viewProductButton : Locator;
    readonly productNameOnProductDetails : Locator;
    readonly categoryOnproductDetails : Locator;
    readonly priceOnproductDetails : Locator;
    readonly quantityOnproductDetails : Locator;
    readonly availabilityOnproductDetails : Locator;
    readonly conditionOnproductDetails : Locator;
    readonly brandOnproductDetails : Locator;
    readonly viewCartLink: Locator;
    readonly productAddedHeader : Locator;
    readonly continueShoppingButton : Locator;
    readonly productPrice: Locator;
    readonly quantityInput: Locator;
    readonly addToCartButton : Locator;
    readonly writeReviewHeader: Locator;
    readonly nameForReview : Locator;
    readonly emailForReview : Locator;
    readonly messageForReview : Locator;
    readonly reviewSubmitButton: Locator;
    readonly reviewSuccessText : Locator;
    readonly productHeader : Locator;
    readonly brandPanel : Locator;
    readonly brandPanelHeader : Locator;
    readonly brandList : Locator;

    // Init selectors using constructor
    constructor(page: Page)
    {
        this.page = page;
        this.allProductsHeader = page.getByRole('heading', { name : 'All Products'});
        this.productSearchInput = page.getByPlaceholder('Search Product');
        this.productSearchButton = page.locator('#submit_search');
        this.viewProductIcon = page.getByRole('link', {name : 'View Product'});
        this.productDetail = page.locator('.product-details');
        this.productInformation = page.locator('.product-information');
        this.searchedProductHeader = page.getByRole('heading', {name : 'Searched Products'});
        this.searchedList = page.locator('.productinfo');
        this.productNames = page.locator('.productinfo p');
        this.viewProductButton = page.getByRole('link', {name : 'View Product'});
        this.productCard = page.locator('.product-image-wrapper');
        this.productOverLayAddToCart = page.locator('.product-overlay .add-to-cart');
        this.productNameOnProductDetails = this.productInformation.locator('h2');
        this.categoryOnproductDetails = this.productInformation.locator('p', {hasText : 'Category:'});
        this.priceOnproductDetails = this.productInformation.locator('span>span');
        this.quantityOnproductDetails = this.productInformation.locator('label');
        this.availabilityOnproductDetails = this.productInformation.locator('p', {hasText : 'Availability:'});
        this.conditionOnproductDetails = this.productInformation.locator('p', {hasText : 'Condition:'});
        this.brandOnproductDetails = this.productInformation.locator('p', {hasText : 'Brand:'});
        this.viewCartLink = page.getByRole('link', { name : 'View Cart'});
        this.productAddedHeader = page.getByRole('heading', {name : 'Added!'});
        this.continueShoppingButton = page.getByRole('button', {name:'Continue Shopping'});
        this.productPrice = page.locator('.productinfo h2');
        this.quantityInput = page.locator('#quantity');
        this.addToCartButton = page.getByRole('button', {name:'Add to cart'});
        this.writeReviewHeader = page.getByRole('link', {name : 'Write Your Review'});
        this.nameForReview = page.getByPlaceholder('Your Name');
        this.emailForReview = page.getByPlaceholder('Email Address', {exact:true});
        this.messageForReview = page.getByPlaceholder('Add Review Here!');
        this.reviewSubmitButton = page.locator('#button-review');
        this.reviewSuccessText = page.locator('text=Thank you for your review.');
        this.productHeader = page.locator('.features_items>h2.title.text-center');
        this.brandPanel = page.locator('.brands_products');
        this.brandPanelHeader = page.locator('.brands_products h2');
        this.brandList = page.locator('.brands_products ul li a');
        this.productCardTexts = page.locator('.product-image-wrapper .productinfo p');
    }

    async verifySearchListProducts(productSearchName : string){
        /* this will convert text from T-Shirt to tshirt*/
        const normalText = (pName : string) => pName.toLowerCase().replace(/[\s\-]/g,'');
        const productListCount = await this.searchedList.count();
        if (productListCount==1) {
            const productName = await this.productNames.innerText();
            expect(normalText(productName)).toContain(normalText(productSearchName));
            logger.info(`Searched product name ${productSearchName} is visible`);
        } else 
        {
            const normalTextSearch = normalText(productSearchName);
            for (let i = 0; i < productListCount; i++) {
                const productNameFromList = await this.productNames.nth(i).innerText();
                if(normalText(productNameFromList).includes(normalTextSearch))
                {
                    logger.info(`Searched product name "${productSearchName}" : From list "${productNameFromList}" `);
                }
                else
                {
                    logger.warn(`Searched Product name ${productSearchName} is not in the list`)
                }
                
            }
        }

    }

    async clickOnProductAddToCart(nameOfProduct : string){
        const produtNameListCount = await this.productNames.count();
        for (let i = 0; i < produtNameListCount; i++) {
            if((await this.productNames.nth(i).innerText()).includes(nameOfProduct))
            {
                await this.productNames.nth(i).hover();
                await this.productOverLayAddToCart.nth(i).waitFor({state: "visible"});
                await this.productOverLayAddToCart.nth(i).click();
                logger.info(`Add To Cart of product "${nameOfProduct}" is clicked`);
                break;
            }            
        }
    }

    async clickOnViewProduct(nameOfProduct : string){
        const produtNameListCount = await this.productNames.count();
        for (let i = 0; i < produtNameListCount; i++) {
            if((await this.productNames.nth(i).innerText()).includes(nameOfProduct))
            {
                logger.info(`Product from List : "${await this.productNames.nth(i).innerText()}"`);
                await this.viewProductButton.nth(i).click();
                logger.info(`View Product button of "${nameOfProduct}" is clicked`)
                break;
            }            
        }
    }

    async verifyProductDetails(){
        await expect(this.productNameOnProductDetails).toBeVisible();
        await expect(this.categoryOnproductDetails).toBeVisible();
        await expect(this.priceOnproductDetails).toBeVisible();
        await expect(this.quantityOnproductDetails).toBeVisible();
        await expect(this.availabilityOnproductDetails).toBeVisible();
        await expect(this.conditionOnproductDetails).toBeVisible();
        await expect(this.brandOnproductDetails).toBeVisible();
    }

    async getProductPrice(nameOfProduct:string){
        const produtNameListCount = await this.productNames.count();
        for (let i = 0; i < produtNameListCount; i++) {
            if((await this.productNames.nth(i).innerText()).includes(nameOfProduct))
            {
                logger.info(`Product from List is : "${await this.productNames.nth(i).innerText()}" and it's price : "${await this.productPrice.nth(i).innerText()}" `);
                return await this.productPrice.nth(i).innerText();
            }            
        }
    }

    async randomProductsSelection(locator : Locator){
        const productListCount = await this.productCard.count();
        const productListTexts = await locator.allInnerTexts();
        const randomIndex = Math.floor(Math.random() * productListTexts.length);
        const randomProductText = productListTexts[randomIndex].replace(/\(\d+\)/g,'').trim();
        logger.info(`Picked random product from list : "${randomProductText}"`);
        return randomProductText;
    }
}