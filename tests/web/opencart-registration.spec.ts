/**
 * Test Case: OpenCart customer registration
 *
 * Tags: @master @sanity @regression @web
 *
 * Steps:
 * 1) Open the application
 * 2) Navigate to My Account → Register
 * 3) Verify the registration page
 * 4) Generate unique customer data
 * 5) Enter registration details
 * 6) Accept the Privacy Policy
 * 7) Submit registration
 * 8) Verify registration succeeds
 * 9) Verify the account-created confirmation
 * 10) Verify authenticated account navigation
 */

import { test, expect } from "../../fixtures/pageFixtures";
import { RandomDataUtil } from "../../utils/dataGenerator";
import type { RegistrationData } from "../../pages/RegisterPage";

test("User registration flow @master @sanity @regression @web", async ({
  homePage,
  registerPage,
  myAccountPage
}) => {
  let registrationData!: RegistrationData;

  await test.step("1) Open the application", async () => {
    expect(await homePage.isHomePageExists()).toBeTruthy();
  });

  await test.step("2) Navigate to My Account → Register", async () => {
    await homePage.clickRegister();
  });

  await test.step("3) Verify the registration page is displayed", async () => {
    expect(await registerPage.isRegisterPageExists()).toBeTruthy();
  });

  await test.step("4) Generate unique customer data", async () => {
    registrationData = {
      firstName: RandomDataUtil.getFirstName(),
      lastName: RandomDataUtil.getLastName(),
      email: `registration.${Date.now()}.${RandomDataUtil.getNumber()}@example.com`,
      telephone: RandomDataUtil.getPhoneNumber(),
      password: RandomDataUtil.getPassword(12)
    };
  });

  await test.step("5) Enter valid registration details", async () => {
    await registerPage.fillRegistrationDetails(registrationData);
  });

  await test.step("6) Accept the Privacy Policy", async () => {
    await registerPage.acceptPrivacyPolicy();
  });

  await test.step("7) Submit the registration form", async () => {
    await registerPage.submitRegistration();
  });

  await test.step("8) Verify registration succeeded", async () => {
    expect(await myAccountPage.isAccountCreatedPageExists()).toBeTruthy();
  });

  await test.step("9) Verify the account-created confirmation", async () => {
    expect(await myAccountPage.isAccountCreatedMessageVisible()).toBeTruthy();
  });

  await test.step("10) Verify authenticated account navigation", async () => {
    expect(await homePage.isAuthenticatedNavigationVisible()).toBeTruthy();
  });

  console.log("✅ User registration flow completed successfully!");
});
