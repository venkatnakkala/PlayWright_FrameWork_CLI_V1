/**
 * Test Case: OpenCart invalid customer login
 *
 * Tags: @master @sanity @regression @web
 *
 * Steps:
 * 1) Open the application
 * 2) Navigate to My Account → Login
 * 3) Enter invalid customer credentials
 * 4) Submit the login form
 * 5) Verify authentication fails
 * 6) Verify the expected warning
 * 7) Verify authenticated navigation is unavailable
 */

import { test, expect } from "../../fixtures/pageFixtures";
import { RandomDataUtil } from "../../utils/dataGenerator";

test("Invalid customer login flow @master @sanity @regression @web", async ({
  homePage,
  loginPage,
  myAccountPage
}) => {
  const invalidEmail = `invalid.${Date.now()}.${RandomDataUtil.getNumber()}@example.com`;
  const invalidPassword = RandomDataUtil.getPassword(12);

  await test.step("1) Open the application", async () => {
    expect(await homePage.isHomePageExists()).toBeTruthy();
  });

  await test.step("2) Navigate to My Account → Login", async () => {
    await homePage.clickLogin();
  });

  await test.step("3) Enter invalid customer credentials", async () => {
    expect(await loginPage.isLoginPageExists()).toBeTruthy();
    await loginPage.fillCredentials(invalidEmail, invalidPassword);
  });

  await test.step("4) Submit the login form", async () => {
    await loginPage.submitLogin();
  });

  await test.step("5) Verify authentication fails", async () => {
    expect(await myAccountPage.isMyAccountPageExists()).toBeFalsy();
  });

  await test.step("6) Verify the expected OpenCart warning", async () => {
    expect(await loginPage.getWarningMessage()).toContain(
      "Warning: No match for E-Mail Address and/or Password."
    );
  });

  await test.step("7) Verify authenticated account navigation is unavailable", async () => {
    expect(await homePage.isAuthenticatedNavigationVisible()).toBeFalsy();
  });

  console.log("✅ Invalid customer login flow completed successfully!");
});
