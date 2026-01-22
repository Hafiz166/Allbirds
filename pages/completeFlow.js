import test, { expect } from '@playwright/test';
import testData from '../features/testData.json';

export default class completeFlow {
  constructor(page) {
    this.page = page;
    this.url = "https://www.allbirds.com/"; // homepage URL
    this.confirmButton = this.page.getByRole('button', { name: 'Confirm' });
    this.selectMens = this.page.getByTestId('desktop-nav-trigger-men');
    this.newArrivals = this.page.getByRole('link', { name: 'New Arrivals' });
    this.menShoe = this.page.locator('[data-analytics-collection-product-grid-card-position]');
    this.selectMenSizeDropDown = this.page.getByText('Size US Men\'s Sizes 8 8.5 9 9');
    this.selectMenSize = this.page.getByRole('button', { name: 'Select size 9', exact: true });
    this.addToCart = this.page.locator('div').filter({ hasText: /^Select A SizeAdd to CartNotify Me$/ }).getByRole('button');
    this.closeCart = this.page.getByRole('button', { name: 'Close cart' });
    this.selectWomens = this.page.getByTestId('desktop-nav-trigger-women');
    this.womenShoe = this.page.getByRole('link', { name: 'Allbirds Slipper Light Tan' });
    this.selectWomenSizeDropDown = this.page.getByText('Size US Sizes W4.5M3W5.5M4W6.');
    this.selectWomenSize = this.page.getByRole('button', { name: 'Select size W6.5/M5' });
    this.selectSales = this.page.getByTestId('desktop-nav-trigger-sale');
    this.allSales = this.page.getByRole('link', { name: 'All Sale' }).first();
    this.salesShoes = this.page.locator('a[data-analytics-collection-product-grid-card-position="1"]');
    this.shoeColor = this.page.getByRole('button', { name: 'Men\'s Tree Dasher 2 - Rustic' });
    this.selectSalesSizeDropDown = this.page.getByText('Size US Men\'s Sizes 8 8.5 9 9');
    this.SalesSize = this.page.getByRole('button', { name: 'Select size 14' });
    this.addSocks = this.page.locator("(//button[@class='w-fit cursor-pointer text-sm font-medium underline md:no-underline md:hover:underline'][normalize-space()='Add+'])[1]");
    this.updateSocksQuantity = this.page.getByRole('listitem').filter({ hasText: 'Anytime No Show SockColor:' }).getByLabel('Increase quantity');
    this.updateMenShoeQuantity = this.page.locator('button[aria-label="Increase quantity"]');
    this.updateSaleShoeQuantity = this.page.getByRole('listitem').filter({ hasText: 'Men\'s Tree Dasher 2Color:' }).getByLabel('Increase quantity');
    this.updateFemaleShoeQuantity = this.page.getByRole('listitem').filter({ hasText: 'Men\'s Tree Dasher 2Color:' }).getByLabel('Increase quantity');
    this.CartIcon = this.page.getByTestId('header-cart-button-desktop');
    this.clickCheckoutButton = this.page.getByRole('button', { name: 'Checkout' });
    this.contactEmailField = this.page.getByRole('textbox', { name: 'Email' });
    this.firstNameField = this.page.getByRole('textbox', { name: 'First name' });
    this.lastNameField = this.page.getByRole('textbox', { name: 'Last name' });
    this.addressField = this.page.getByRole('combobox', { name: 'Address' });
    this.cityField = this.page.getByRole('textbox', { name: 'City' });
    this.selectStateDropDown = this.page.getByLabel('State');
    this.zipCode = this.page.getByRole('textbox', { name: 'ZIP code' });
    this.offerCheckBox = this.page.getByRole('checkbox', { name: 'Text me with news and offers' });
    this.offersNum = this.page.getByRole('region', { name: 'Shipping address' }).getByPlaceholder('Mobile phone number');
    this.enterCardNum = this.page.locator('iframe[name="card-fields-number-sbxxod07s5r00000"]').contentFrame().getByRole('textbox', { name: 'Card number' });
    this.expirationDate = this.page.locator('iframe[name="card-fields-expiry-skix6yglgne00000"]').contentFrame().getByRole('textbox', { name: 'Expiration date (MM / YY)' });
    this.securityCode = this.page.locator('iframe[name="card-fields-verification_value-mixz3tyy7a000000"]').contentFrame().getByRole('textbox', { name: 'Security code' });
    this.cardName= this.page.locator('iframe[name="card-fields-name-o98efwd0ocr00000"]').contentFrame().getByRole('textbox', { name: 'Name on card' });
    this.rememberMeCheckBox = this.page.getByRole('checkbox', { name: 'Save my information for a' });
    this.rememberMeCheckBoxNumberField = this.page.getByRole('textbox', { name: 'Mobile phone number' });
    this.discountCode = this.page.getByRole('textbox', { name: 'Discount code or gift card' });
    this.chatButton = this.page.locator('#chat0').contentFrame().locator('iframe').contentFrame().getByRole('button', { name: 'Chat' });
    this.recomendation = this.page.getByRole('button', { name: 'Recommended for you' });
}

    // Navigate to HomePage
    async gotoHomePage() {
        console.log("Navigating to Home Page");
    await this.page.goto(this.url, { 
        waitUntil: 'domcontentloaded', // only wait for DOM
        timeout: 60000                 // allow 60s max
        });
    }

    async clickLocationPopUp() {
    console.log("Checking for Country Select PopUp...");

    try {
        // Wait up to 10 seconds for popup (adjust timeout if needed)
        await this.confirmButton.waitFor({ state: 'visible', timeout: 10000 });

        // Click the popup confirm button when visible
        await this.confirmButton.click();
        console.log("Country popup clicked successfully");
    } catch (error) {
        // If popup never appears, just continue gracefully
        console.log("No popup found within timeout, moving to next step...");
    }
}


    async clickMensFromHeader(){
        await this.selectMens.click();
        console.log("Mens Category is clicked");
    }

    async clickNewArrivals(){
        await this.newArrivals.click();
        console.log("=> Category New Arrival is Clicked");
    }

    async clickOnMenShoe(){
        await this.page.waitForSelector('[data-analytics-collection-product-grid-card-position]');
        await this.menShoe.first().click();
        console.log("Clicked On => Latest show in Men");
    }

    async selectMSizeDropDown(){
        await this.selectMenSizeDropDown.click();
        console.log("Clicked Size Drop Down");
    }

    async selectMSize(){
        await this.selectMenSize.click();
        console.log("Select size => 9");
        await this.page.waitForTimeout(2000);
    }

    async clickAddToCartButton() {
        await this.addToCart.waitFor({ state: 'visible', timeout: 10000 });
        await this.addToCart.click();
        console.log("Added To Cart Successfully");
        await this.page.waitForTimeout(2000);
    }

    async clickCloseCart(){
        await this.page.waitForTimeout(2000);
        await this.closeCart.click();
        console.log("Cart Closed");
    }

    async clickWomenFromHeader(){
        await this.selectWomens.click();
        console.log("Women Category is Clicked");
        await this.page.waitForTimeout(2000);
    }

    async clickOnWomenShoe(){
        await this.womenShoe.click();
        console.log("Clicked On => Allbirds Slipper");
    }

    async selectWSizeDropDown(){
        await this.selectWomenSizeDropDown.click();
        console.log("Selecting Size OF Women Size");
    }

    async selectWSize(){
        await this.selectWomenSize.click();
        console.log("Selected size W6.5/M5");
        await this.page.waitForTimeout(2000);
    }

    async SelectSaleFromHeader(){
        await this.selectSales.click();
        console.log("Sales Selected From Menu");
    }

    async clickAllSales(){
        await this.allSales.click();
        console.log("Mens Sales Selected");
        await this.page.waitForTimeout(2000);
    }

    async clickSaleMaleShoe(){
        await this.page.waitForSelector('a[data-analytics-collection-product-grid-card-position="1"]');
        await this.salesShoes.first().click();
        console.log("Latest Men Shoe from sale Selected");
    }

    async selectShoeColor(){
        await this.shoeColor.click();
        console.log("Color => Rustic");
    }

    async selectSalesShoeSizeDropDown(){
        await this.selectSalesSizeDropDown.click();
        console.log("sales Size Dropdown is clicked");
    }

    async clickSaleSize(){
        await this.selectSales.click();
        console.log("Selected size 14");
        await this.page.waitForTimeout(2000);
    }

    async clickAddSocks() {
        try {
            const isVisible = await this.addSocks.isVisible();
            if (isVisible) {
                await this.addSocks.click({ force: true });
                console.log("Socks Added Successfully");
            } else {
                console.log("Socks button not visible, skipping...");
            }
        } catch (error) {
            console.log("Socks button not found, skipping this step.");
        }
    }


    async updateMenQuantity(){
        await this.updateMenShoeQuantity.first().click();
        console.log("Added 1 more Item In Men Shoe");
        await this.page.waitForTimeout(2000);
    }

    async updateFemaleQuantity(){
        await this.updateFemaleShoeQuantity.click();
        console.log("Added 1 more Item In Female Shoe");
        await this.page.waitForTimeout(2000);
    }

    async updateSaleQuantity(){
        await this.updateSaleShoeQuantity.click();
        console.log("Added 1 more Item In Shoe");
        await this.page.waitForTimeout(2000);
    }

    async clickCartIcon(){
        await this.CartIcon.click();
        console.log("Cart Page Is Opened");
    }

    async clickCheckout(){
        await this.clickCheckoutButton.click();
        console.log("Redirected to Checkout Page");
    }

    async enterContactEmail(){
        await this.contactEmailField.fill(testData.user.email);
        console.log("EMail Is Entered");
    }

    async enterFirstName(){
        await this.firstNameField.fill(testData.user.firstName);
        console.log("First Name Is Entered");
    }

    async enterLastName(){
        await this.lastNameField.fill(testData.user.lastName);
        console.log("Last Name Is Entered");
    }

    async enterAddress(){
        await this.addressField.fill(testData.address.street);
        console.log("Address Is Entered");
    }

    async enterCity(){
        await this.cityField.fill(testData.address.city);
        console.log("City Is Entered");
    }

    async selectState(){
        await this.selectStateDropDown.click();
        await this.page.locator("#Select1").click();
        console.log("State is Selected");
    }

    async enterZipCode(){
        await this.zipCode.fill(testData.address.zip);
        console.log("Zipcode is entered");
    }

    async newsCheckbox(){
        await this.offerCheckBox.click();
        console.log("Checked Offer and News checkbox");
    }

    async enterOfferNum(){
        await this.offersNum.fill(testData.user.phone);
        console.log("Offers Mobile Num Is Entered");
    }

    async creditCardNum() {
        console.log("Entering Credit Card Number...");

        // Wait for the iframe and fill the field safely
        const frame = this.page.frameLocator('iframe[name^="card-fields-number"]');
        await frame.getByRole('textbox', { name: 'Card number' }).waitFor({ state: 'visible', timeout: 20000 });

        await frame.getByRole('textbox', { name: 'Card number' }).fill(testData.payment.cardNumber);

        console.log("Credit Card Num Is Entered");
    }


    async enterExpirationDate() {
        const frame = this.page.frameLocator('iframe[name^="card-fields-expiry"]');
        await frame.getByRole('textbox', { name: 'Expiration date (MM / YY)' })
            .fill(`${testData.payment.expiryMonth}/${testData.payment.expiryYear.slice(-2)}`);
        console.log("Expiration Date Entered Successfully");
    }


    async enterSecurityCode() {
        const frame = this.page.frameLocator('iframe[name^="card-fields-verification_value"]');
        await frame.getByRole('textbox', { name: 'Security code' }).fill(testData.payment.cvc);
        console.log("CVC Entered Successfully");
    }


    async enterNameOnCard() {
        const frame = this.page.frameLocator('iframe[name^="card-fields-name"]');
        await frame.getByRole('textbox', { name: 'Name on card' }).fill(testData.payment.cardHolder);
        console.log("Card Holder Name Entered Successfully");
    }


    async clickRememberMeCheckbox() {
        try {
            await this.rememberMeCheckBox.click();
            await this.rememberMeCheckBoxNumberField.waitFor({ state: 'visible', timeout: 5000 });
            await this.rememberMeCheckBoxNumberField.fill(testData.user.phone);
            console.log("Remember me Phone Entered Successfully");
        } catch (error) {
            console.log("Remember Me checkbox or phone field not found — skipping step.");
        }
    }


    async applyDiscount(){
        await this.discountCode.fill("ABCYE");
        console.log("Discount Coupen is Entered");
    }

    async clickChatButton(){
        await this.chatButton.click();
        console.log("Chat BUtton is clicked");
    }

    async clickRecomendation(){
        await this.recomendation.click();
        console.log("recomended is closed");
    }

    async ensureCartIsOpen() {
  try {
    console.log("Forcing cart open by clicking the Cart Icon...");

    // Always click cart icon to ensure cart opens fresh
    await this.CartIcon.click();
    await this.page.waitForTimeout(3000); // wait for cart drawer animation
    console.log("Cart opened successfully.");

  } catch (error) {
    console.warn("First attempt to open cart failed, retrying...");
    try {
      await this.page.waitForTimeout(2000);
      await this.CartIcon.click();
      await this.page.waitForTimeout(3000);
      console.log("Cart opened successfully after retry.");
    } catch (err) {
      console.error("Failed to open cart even after retry:", err);
    }
  }
}


}


