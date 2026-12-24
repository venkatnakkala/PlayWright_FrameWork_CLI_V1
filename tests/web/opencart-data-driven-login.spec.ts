/**
 * Test Case: OpenCart login using external test data
 *
 * Tags: @master @datadriven @regression @web
 */

import { test, expect } from "../../fixtures/pageFixtures";
import { DataProvider } from "../../utils/DataReader";

type LoginRow = {
  testName?: string;
  TestName?: string;
  email?: string;
  password?: string;
  expected: "success" | "failure";
};

const loginRows = DataProvider.readJson("./testdata/opencart_logindata.json") as LoginRow[];

test.describe.configure({ retries: 0 });

loginRows.forEach((row, index) => {
  const testName = row.testName ?? row.TestName ?? `Login case ${index + 1}`;
  const email = row.email?.trim() ?? "";
  const password = row.password?.trim() ?? "";

  test(`${index + 1}) ${testName} @datadriven @regression @web`, async ({
    homePage,
    loginPage,
    myAccountPage
  }) => {
    await test.step("1) Open the OpenCart login page", async () => {
      await homePage.clickLogin();
      expect(await loginPage.isLoginPageExists()).toBeTruthy();
    });

    await test.step("2) Enter the external email and password values", async () => {
      await loginPage.fillCredentials(email, password);
    });

    await test.step("3) Submit the login form", async () => {
      await loginPage.submitLogin();
    });

    await test.step("4) Validate the outcome for this data row", async () => {
      if (row.expected === "success") {
        const isAuthenticated = await myAccountPage.isMyAccountPageExists();
        const warning = await loginPage.getWarningMessage();
        expect(
          isAuthenticated,
          warning ? `OpenCart rejected this login: ${warning}` : "Expected My Account after login"
        ).toBeTruthy();
      } else {
        expect(await myAccountPage.isMyAccountPageExists()).toBeFalsy();
        const warning = await loginPage.getWarningMessage();
        expect(
          warning.includes("Warning: No match for E-Mail Address and/or Password.") ||
            warning.includes("Warning: Your account has exceeded allowed number of login attempts.")
        ).toBeTruthy();
      }
    });

    console.log(`✅ Data-driven login '${testName}' completed successfully!`);
  });
});
