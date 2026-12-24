import { Page, Locator } from "@playwright/test";
import { CartPage } from "./CartPage";

export class ProductPage {
  private readonly page: Page;

  // Locators
  private readonly productHeading: Locator;
  private readonly quantityField: Locator;
  private readonly addToCartButton: Locator;
  private readonly successAlert: Locator;
  private readonly shoppingCartLink: Locator;

  constructor(page: Page) {
    this.page = page;

    // Initialize locators with CSS selectors
    this.productHeading = page.locator("#content h1");
    this.quantityField = page.locator("#input-quantity");
    this.addToCartButton = page.getByRole("button", { name: "Add to Cart" });
    this.successAlert = page.locator(".alert-success");
    this.shoppingCartLink = this.successAlert.getByRole("link", { name: "shopping cart" });
  }

  /**
   * Checks whether product details are displayed
   * @returns Promise<boolean>
   */
  async isProductPageExists(): Promise<boolean> {
    return this.productHeading.isVisible();
  }

  /**
   * Sets the quantity to add
   * @param quantity - Requested product quantity
   */
  async setQuantity(quantity: string): Promise<void> {
    await this.quantityField.fill(quantity);
  }

  /**
   * Adds the product to the shopping cart
   */
  async addToCart(): Promise<void> {
    await this.addToCartButton.click();
  }

  /**
   * Checks whether the add-to-cart confirmation is displayed
   * @returns Promise<boolean>
   */
  async isSuccessMessageVisible(): Promise<boolean> {
    await this.successAlert.waitFor({ state: "visible" });
    return this.successAlert.isVisible();
  }

  /**
   * Opens the shopping cart from the add-to-cart confirmation
   * @returns Promise<CartPage>
   */
  async openCart(): Promise<CartPage> {
    await this.shoppingCartLink.click();
    return new CartPage(this.page);
  }
}
