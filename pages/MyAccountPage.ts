import { Page, Locator } from "@playwright/test";

export class MyAccountPage {
  private readonly page: Page;

  // Locators
  private readonly accountCreatedHeading: Locator;
  private readonly accountHeading: Locator;

  constructor(page: Page) {
    this.page = page;

    // Initialize locators with CSS selectors
    this.accountCreatedHeading = page.getByRole("heading", {
      name: "Your Account Has Been Created!"
    });
    this.accountHeading = page.locator("#content").getByRole("heading", { name: "My Account" });
  }

  /**
   * Checks whether the account-created confirmation is displayed
   * @returns Promise<boolean>
   */
  async isAccountCreatedMessageVisible(): Promise<boolean> {
    return this.accountCreatedHeading.isVisible();
  }

  /**
   * Checks whether registration reached the account-created route
   * @returns Promise<boolean>
   */
  async isAccountCreatedPageExists(): Promise<boolean> {
    return this.page.url().includes("route=account/success");
  }

  /**
   * Checks whether the authenticated My Account page is displayed
   * @returns Promise<boolean>
   */
  async isMyAccountPageExists(): Promise<boolean> {
    return this.accountHeading.isVisible();
  }

  /**
   * Checks whether the browser is on the My Account route
   * @returns Promise<boolean>
   */
  async isMyAccountRoute(): Promise<boolean> {
    return this.page.url().includes("route=account/account");
  }
}
