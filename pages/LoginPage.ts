import { Page, Locator } from "@playwright/test";

export class LoginPage {
  private readonly page: Page;

  // Locators
  private readonly heading: Locator;
  private readonly emailField: Locator;
  private readonly passwordField: Locator;
  private readonly loginButton: Locator;
  private readonly warningAlert: Locator;

  constructor(page: Page) {
    this.page = page;

    // Initialize locators with CSS selectors
    this.heading = page.getByRole("heading", { name: "Returning Customer" });
    this.emailField = page.locator("#input-email");
    this.passwordField = page.locator("#input-password");
    this.loginButton = page.getByRole("button", { name: "Login", exact: true });
    this.warningAlert = page.locator(".alert-danger");
  }

  /**
   * Checks whether the login page is displayed
   * @returns Promise<boolean>
   */
  async isLoginPageExists(): Promise<boolean> {
    return this.heading.isVisible();
  }

  /**
   * Enters the supplied customer credentials
   * @param email - Customer email address
   * @param password - Customer password
   */
  async fillCredentials(email: string, password: string): Promise<void> {
    await this.emailField.fill(email);
    await this.passwordField.fill(password);
  }

  /**
   * Submits the login form
   */
  async submitLogin(): Promise<void> {
    await this.loginButton.click();
  }

  /**
   * Gets the login warning, if one is displayed
   * @returns Promise<string>
   */
  async getWarningMessage(): Promise<string> {
    if (!(await this.warningAlert.isVisible())) {
      return "";
    }
    return (await this.warningAlert.textContent())?.trim() ?? "";
  }

  /**
   * Enters and submits the supplied customer credentials
   * @param email - Customer email address
   * @param password - Customer password
   */
  async login(email: string, password: string): Promise<void> {
    await this.fillCredentials(email, password);
    await this.submitLogin();
  }
}
