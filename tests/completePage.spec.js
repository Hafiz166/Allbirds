import { test, expect } from '@playwright/test';
import CompleteFlow from '../pages/completeFlow.js';   // match the class name (capital C)

test('VISIT THE WEBSITE', async ({ page }) => {
  // Create object of page class for functions
  const complete = new CompleteFlow(page);
  //Goto HomePage
  await complete.gotoHomePage();
  //validation to verify the url
  await expect(page).toHaveURL("https://www.allbirds.com/");
  //Click the location popup
  await complete.clickLocationPopUp();
  //select the mens category from menu bar
  await complete.clickMensFromHeader();
  //new arrival link
  await complete.clickNewArrivals();
  //Selecting the men shoe
  await complete.clickOnMenShoe();
  //selecting Men Shoe Size DropDOwn
  await complete.selectMSizeDropDown();
  //selecting the size Men Shoe
  await complete.selectMSize();
  //click on add to cart button
  await complete.clickAddToCartButton();
  //now adding socks from the cart section
  await page.waitForTimeout(2000);
  await complete.clickAddSocks();
  //close the cart button
  await complete.clickCloseCart();
  //clicking on women section from header
  await complete.clickWomenFromHeader();
  //clicking the new arrival in women section
  await complete.clickNewArrivals();
  //selecting the women shoe
  await complete.clickOnWomenShoe();
  //selecting the women shoe size from drop down
  await complete.selectWSizeDropDown();
  //select the size of women shoe
  await complete.selectWSize();
  //click on add to cart button
  await complete.clickAddToCartButton();
  //click on close cart
  await complete.clickCloseCart();
  //clicked the sales section from header
  await complete.SelectSaleFromHeader();
  //clicked the all sale from the menu
  await complete.clickAllSales();
  //selecting the male shoe from drop down
  await complete.clickSaleMaleShoe();
  //selecting the shoe color
  await complete.selectShoeColor();
  //selecting the shoe size from drop down
  await complete.selectSalesShoeSizeDropDown();
  //click on desired size
  await complete.clickSaleSize();
  //click on add to cart button on sales page
  await complete.clickAddToCartButton();
  // Make sure cart is open before quantity updates
  await complete.ensureCartIsOpen();
  await complete.clickRecomendation();
  //updating the men shoe quantity
  await complete.updateMenQuantity();
  //click the close cart section
  await complete.clickCloseCart();
  //now click the cart icon from homepage
  await complete.clickCartIcon();
  //now click on checkout 
  await complete.clickCheckout();
  //now enter the email 
  await complete.enterContactEmail();
  //enter the first name in form field
  await complete.enterFirstName();
  //enter the last name in field
  await complete.enterLastName();
  //enter the address in form 
  await complete.enterAddress();
  //enter the city 
  await complete.enterCity();
  //select the state from drop down
  await complete.selectState();
  //enter the zip code
  await complete.enterZipCode();
  //checked the new letter checkbox
  await complete.newsCheckbox();
  //enter the num for offers
  await complete.enterOfferNum();
  //enter the credit card num 
  await complete.creditCardNum();
  //enter the expiry date on card
  await complete.enterExpirationDate();
  //enter the security code 
  await complete.enterSecurityCode();
  //enter the name on the card
  await complete.enterNameOnCard();
  //checked the remember me checkbox
  await complete.clickRememberMeCheckbox();
  //enter the promo code or discount coupen
  await complete.applyDiscount();
  
});
