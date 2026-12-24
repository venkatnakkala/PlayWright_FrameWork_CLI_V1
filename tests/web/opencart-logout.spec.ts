/**
 * Test Case: OpenCart customer logout
 *
 * Tags: @master @sanity @regression @web
 *
 * Steps:
 * 1) Open the application
 * 2) Log in with valid customer credentials
 * 3) Verify authentication
 * 4) Navigate to the account logout option
 * 5) Click Logout
 * 6) Verify the logout confirmation
 * 7) Click Continue
 * 8) Verify the homepage redirect
 * 9) Verify authenticated options are unavailable
 */

import { test, expect } from "../../fixtures/pageFixtures";
import { RandomDataUtil } from "../../utils/dataGenerator";

test("Customer logout flow @master @sanity @regression @web", async ({
  homePage,
  registerPage,
  loginPage,
  myAccountPage,
  logoutPage
}) => {
  const customer = {
    firstName: RandomDataUtil.getFirstName(),
    lastName: RandomDataUtil.getLastName(),
    email: `logout.${Date.now()}.${RandomDataUtil.getNumber()}@example.com`,
    telephone: RandomDataUtil.getPhoneNumber(),
    password: RandomDataUtil.getPassword(12)
  };

  await test.step("Prepare a valid customer account for the logout flow", async () => {
    await homePage.clickRegister();
    await registerPage.completeRegistration(customer);
    expect(await myAccountPage.isAccountCreatedMessageVisible()).toBeTruthy();

    const setupLogoutPage = await homePage.clickLogout();
    expect(await setupLogoutPage.isLogoutPageExists()).toBeTruthy();
    await setupLogoutPage.clickContinue();
  });

  await test.step("1) Open the application", async () => {
    expect(await homePage.isHomePageExists()).toBeTruthy();
  });

  await test.step("2) Log in using valid customer credentials", async () => {
    await homePage.clickLogin();
    expect(await loginPage.isLoginPageExists()).toBeTruthy();
    await loginPage.login(customer.email, customer.password);
  });

  await test.step("3) Verify successful authentication", async () => {
    expect(await myAccountPage.isMyAccountPageExists()).toBeTruthy();
    expect(await myAccountPage.isMyAccountRoute()).toBeTruthy();
  });

  await test.step("4) Navigate to the account logout option", async () => {
    await homePage.openAccountMenu();
    expect(await homePage.isLogoutOptionAvailable()).toBeTruthy();
  });

  await test.step("5) Click Logout", async () => {
    await homePage.clickLogoutOption();
  });

  await test.step("6) Verify the logout confirmation page", async () => {
    expect(await logoutPage.isLogoutPageExists()).toBeTruthy();
  });

  await test.step("7) Click Continue", async () => {
    await logoutPage.clickContinue();
  });

  await test.step("8) Verify redirect to the homepage", async () => {
    expect(await homePage.isHomePageExists()).toBeTruthy();
  });

  await test.step("9) Verify authenticated account options are unavailable", async () => {
    expect(await homePage.isAuthenticatedNavigationVisible()).toBeFalsy();
  });

  console.log("✅ Customer logout flow completed successfully!");
});
