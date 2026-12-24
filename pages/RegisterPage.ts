import { Page, Locator } from "@playwright/test";
import type { MyAccountPage } from "./MyAccountPage";

export type RegistrationData = {
  firstName: string;
  lastName: string;
  email: string;
  telephone: string;
  password: string;
};

export class RegisterPage {
  private readonly page: Page;

  // Locators
  private readonly heading: Locator;
  private readonly firstNameField: Locator;
  private readonly lastNameField: Locator;
  private readonly emailField: Locator;
  private readonly telephoneField: Locator;
  private readonly passwordField: Locator;
  private readonly confirmPasswordField: Locator;
  private readonly privacyCheckbox: Locator;
  private readonly continueButton: Locator;

  constructor(page: Page) {
    this.page = page;

    // Initialize locators with CSS selectors
    this.heading = page.getByRole("heading", { name: "Register Account" });
    this.firstNameField = page.locator("#input-firstname");
    this.lastNameField = page.locator("#input-lastname");
    this.emailField = page.locator("#input-email");
    this.telephoneField = page.locator("#input-telephone");
    this.passwordField = page.locator("#input-password");
    this.confirmPasswordField = page.locator("#input-confirm");
    this.privacyCheckbox = page.locator("input[name='agree']");
    this.continueButton = page.getByRole("button", { name: "Continue" });
  }

  /**
   * Checks whether the registration page is displayed
   * @returns Promise<boolean>
   */
  async isRegisterPageExists(): Promise<boolean> {
    return this.heading.isVisible();
  }

  /**
   * Fills the customer details in the registration form
   * @param data - Customer details to register
   */
  async fillRegistrationDetails(data: RegistrationData): Promise<void> {
    await this.firstNameField.fill(data.firstName);
    await this.lastNameField.fill(data.lastName);
    await this.emailField.fill(data.email);
    await this.telephoneField.fill(data.telephone);
    await this.passwordField.fill(data.password);
    await this.confirmPasswordField.fill(data.password);
  }

  /**
   * Accepts the Privacy Policy
   */
  async acceptPrivacyPolicy(): Promise<void> {
    await this.privacyCheckbox.check();
  }

  /**
   * Submits the registration form
   * @returns Promise<MyAccountPage>
   */
  async submitRegistration(): Promise<MyAccountPage> {
    await this.continueButton.click();
    const { MyAccountPage } = await import("./MyAccountPage");
    return new MyAccountPage(this.page);
  }

  /**
   * Completes the registration form
   * @param data - Customer details to register
   * @returns Promise<MyAccountPage>
   */
  async completeRegistration(data: RegistrationData): Promise<MyAccountPage> {
    try {
      await this.fillRegistrationDetails(data);
      await this.acceptPrivacyPolicy();
      return await this.submitRegistration();
    } catch (error) {
      console.log(`Registration submission failed: ${error}`);
      throw error;
    }
  }
}
