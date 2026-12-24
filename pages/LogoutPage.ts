import { Page, Locator } from "@playwright/test";
import type { HomePage } from "./HomePage";

export class LogoutPage {
  private readonly page: Page;

  // Locators
  private readonly heading: Locator;
  private readonly continueLink: Locator;

  constructor(page: Page) {
    this.page = page;

    // Initialize locators with CSS selectors
    this.heading = page.getByRole("heading", { name: "Account Logout" });
    this.continueLink = page.getByRole("link", { name: "Continue" });
  }

  /**
   * Checks whether the logout confirmation page is displayed
   * @returns Promise<boolean>
   */
  async isLogoutPageExists(): Promise<boolean> {
    return this.heading.isVisible();
  }

  /**
   * Continues to the store homepage
   * @returns Promise<HomePage>
   */
  async clickContinue(): Promise<HomePage> {
    await this.continueLink.click();
    const { HomePage } = await import("./HomePage");
    return new HomePage(this.page);
  }
}
