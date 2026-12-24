import { Page, Locator } from "@playwright/test";
import { LoginPage } from "./LoginPage";
import { RegisterPage } from "./RegisterPage";
import { SearchPage } from "./SearchPage";

export class HomePage {
  private readonly page: Page;

  // Locators
  private readonly myAccountMenu: Locator;
  private readonly registerLink: Locator;
  private readonly loginLink: Locator;
  private readonly logoutLink: Locator;
  private readonly searchField: Locator;
  private readonly searchButton: Locator;

  constructor(page: Page) {
    this.page = page;

    // Initialize locators with CSS selectors
    this.myAccountMenu = page.locator("#top-links").getByRole("link", { name: "My Account" });
    this.registerLink = page.locator("#top-links").getByRole("link", { name: "Register", exact: true });
    this.loginLink = page.locator("#top-links").getByRole("link", { name: "Login", exact: true });
    this.logoutLink = page.locator("#top-links").getByRole("link", { name: "Logout", exact: true });
    this.searchField = page.getByRole("textbox", { name: "Search" });
    this.searchButton = page.locator("#search button");
  }

  /**
   * Checks whether the store homepage is displayed
   * @returns Promise<boolean>
   */
  async isHomePageExists(): Promise<boolean> {
    return this.page.getByRole("heading", { name: "Featured" }).isVisible();
  }

  /**
   * Checks whether the main product search field is displayed
   * @returns Promise<boolean>
   */
  async isSearchFieldVisible(): Promise<boolean> {
    return this.searchField.isVisible();
  }

  /**
   * Enters a product search term
   * @param productName - Product name to search
   */
  async enterSearchTerm(productName: string): Promise<void> {
    await this.searchField.fill(productName);
  }

  /**
   * Submits the product search
   * @returns Promise<SearchPage>
   */
  async submitSearch(): Promise<SearchPage> {
    await this.searchButton.click();
    return new SearchPage(this.page);
  }

  /**
   * Opens the customer registration page
   * @returns Promise<RegisterPage>
   */
  async clickRegister(): Promise<RegisterPage> {
    await this.myAccountMenu.click();
    await this.registerLink.click();
    return new RegisterPage(this.page);
  }

  /**
   * Opens the customer login page
   * @returns Promise<LoginPage>
   */
  async clickLogin(): Promise<LoginPage> {
    await this.myAccountMenu.click();
    await this.loginLink.click();
    return new LoginPage(this.page);
  }

  /**
   * Opens the My Account menu
   */
  async openAccountMenu(): Promise<void> {
    await this.myAccountMenu.click();
  }

  /**
   * Checks whether the Logout option is available
   * @returns Promise<boolean>
   */
  async isLogoutOptionAvailable(): Promise<boolean> {
    return this.logoutLink.isVisible();
  }

  /**
   * Clicks Logout in the open My Account menu
   * @returns Promise<LogoutPage>
   */
  async clickLogoutOption(): Promise<import("./LogoutPage").LogoutPage> {
    await this.logoutLink.click();
    const { LogoutPage } = await import("./LogoutPage");
    return new LogoutPage(this.page);
  }

  /**
   * Logs out the current customer
   * @returns Promise<LogoutPage>
   */
  async clickLogout(): Promise<import("./LogoutPage").LogoutPage> {
    await this.openAccountMenu();
    return this.clickLogoutOption();
  }

  /**
   * Checks whether authenticated account navigation is available
   * @returns Promise<boolean>
   */
  async isAuthenticatedNavigationVisible(): Promise<boolean> {
    await this.openAccountMenu();
    return this.isLogoutOptionAvailable();
  }

  /**
   * Searches for a product
   * @param productName - Product name to search
   * @returns Promise<SearchPage>
   */
  async searchProduct(productName: string): Promise<SearchPage> {
    await this.enterSearchTerm(productName);
    return this.submitSearch();
  }
}
