/**
 * Test Case: Complete OpenCart customer shopping journey
 *
 * Tags: @master @sanity @regression @e2e @web
 *
 * Steps:
 * 1) Open the application
 * 2) Register a new customer with generated data
 * 3) Verify successful registration
 * 4) Log out
 * 5) Log in with the new credentials
 * 6) Verify successful authentication
 * 7) Search for the known product
 * 8) Open the product details page
 * 9) Add the product to the cart
 * 10) Open the shopping cart
 * 11) Verify the product
 * 12) Verify the quantity
 * 13) Verify the product price
 * 14) Verify the cart total
 * 15) Verify the journey completed without errors
 */

import { test, expect } from "../../fixtures/pageFixtures";
import { RandomDataUtil } from "../../utils/dataGenerator";
import { Helper } from "../../utils/helper";

test("End-to-end shopping flow @master @sanity @regression @e2e @web", async ({
  homePage,
  registerPage,
  myAccountPage,
  logoutPage,
  loginPage,
  searchPage,
  productPage,
  cartPage
}) => {
  const { productName, productQuantity, totalPrice } = Helper.getProductDetails();
  const registrationData = {
    firstName: RandomDataUtil.getFirstName(),
    lastName: RandomDataUtil.getLastName(),
    email: `e2e.${Date.now()}.${RandomDataUtil.getNumber()}@example.com`,
    telephone: RandomDataUtil.getPhoneNumber(),
    password: RandomDataUtil.getPassword(12)
  };

  await test.step("1) Open the application", async () => {
    expect(await homePage.isHomePageExists()).toBeTruthy();
  });

  await test.step("2) Register a new customer with dynamically generated data", async () => {
    await homePage.clickRegister();
    expect(await registerPage.isRegisterPageExists()).toBeTruthy();
    await registerPage.completeRegistration(registrationData);
  });

  await test.step("3) Verify successful registration", async () => {
    expect(await myAccountPage.isAccountCreatedMessageVisible()).toBeTruthy();
  });

  await test.step("4) Log out", async () => {
    await homePage.clickLogout();
    expect(await logoutPage.isLogoutPageExists()).toBeTruthy();
    await logoutPage.clickContinue();
  });

  await test.step("5) Log in again with the newly created credentials", async () => {
    await homePage.clickLogin();
    expect(await loginPage.isLoginPageExists()).toBeTruthy();
    await loginPage.login(registrationData.email, registrationData.password);
  });

  await test.step("6) Verify successful authentication", async () => {
    expect(await myAccountPage.isMyAccountPageExists()).toBeTruthy();
  });

  await test.step("7) Search for the known product", async () => {
    await homePage.searchProduct(productName);
    expect(await searchPage.isSearchPageExists()).toBeTruthy();
    expect(await searchPage.hasProduct(productName)).toBeTruthy();
  });

  await test.step("8) Open the product details page", async () => {
    await searchPage.openProduct(productName);
    expect(await productPage.isProductPageExists()).toBeTruthy();
  });

  await test.step("9) Add the product to the cart", async () => {
    await productPage.setQuantity(productQuantity);
    await productPage.addToCart();
    expect(await productPage.isSuccessMessageVisible()).toBeTruthy();
  });

  await test.step("10) Open the shopping cart", async () => {
    await productPage.openCart();
    expect(await cartPage.isCartPageExists()).toBeTruthy();
  });

  await test.step("11) Verify the correct product is in the cart", async () => {
    expect(await cartPage.hasProduct(productName)).toBeTruthy();
  });

  await test.step("12) Verify the cart quantity", async () => {
    expect(await cartPage.getQuantity()).toBe(productQuantity);
  });

  await test.step("13) Verify the product price", async () => {
    expect(await cartPage.getProductPrice(productName)).toContain(totalPrice);
  });

  await test.step("14) Verify the applicable cart total", async () => {
    expect(await cartPage.getTotal()).toContain(totalPrice);
  });

  await test.step("15) Verify the complete journey finished without errors", async () => {
    expect(await cartPage.isCartPageExists()).toBeTruthy();
    expect(await cartPage.getTotal()).toBeTruthy();
  });

  console.log("✅ End-to-end shopping flow completed successfully!");
});
