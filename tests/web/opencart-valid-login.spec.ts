/**
 * Test Case: OpenCart valid customer login
 *
 * Tags: @master @sanity @regression @web
 *
 * Steps:
 * 1) Open the application
 * 2) Navigate to My Account → Login
 * 3) Verify the login page
 * 4) Enter configured customer credentials
 * 5) Submit the login form
 * 6) Verify successful authentication
 * 7) Verify the My Account redirect
 * 8) Verify authenticated account navigation
 */

import { test, expect } from "../../fixtures/pageFixtures";
import { Helper } from "../../utils/helper";

test("Valid customer login flow @master @sanity @regression @web", async ({
  homePage,
  loginPage,
  myAccountPage
}) => {
  const { email, password } = Helper.getLoginDetails();

  await test.step("1) Open the application", async () => {
    expect(await homePage.isHomePageExists()).toBeTruthy();
  });

  await test.step("2) Navigate to My Account → Login", async () => {
    await homePage.clickLogin();
  });

  await test.step("3) Verify that the login page is displayed", async () => {
    expect(await loginPage.isLoginPageExists()).toBeTruthy();
  });

  await test.step("4) Enter valid credentials from configured test data", async () => {
    await loginPage.fillCredentials(email, password);
  });

  await test.step("5) Submit the login form", async () => {
    await loginPage.submitLogin();
  });

  await test.step("6) Verify successful authentication", async () => {
    const isAuthenticated = await myAccountPage.isMyAccountPageExists();
    const warning = await loginPage.getWarningMessage();
    expect(
      isAuthenticated,
      warning ? `OpenCart rejected the configured login: ${warning}` : "Expected customer authentication to succeed"
    ).toBeTruthy();
  });

  await test.step("7) Verify redirect to the My Account section", async () => {
    expect(await myAccountPage.isMyAccountRoute()).toBeTruthy();
  });

  await test.step("8) Verify the authenticated account navigation", async () => {
    expect(await homePage.isAuthenticatedNavigationVisible()).toBeTruthy();
  });

  console.log("✅ Valid customer login flow completed successfully!");
});
