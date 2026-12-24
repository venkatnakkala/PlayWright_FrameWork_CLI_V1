import { Page, Locator } from "@playwright/test";

export class CartPage {
  private readonly page: Page;

  // Locators
  private readonly heading: Locator;
  private readonly productRows: Locator;
  private readonly quantityFields: Locator;
  private readonly totalRow: Locator;

  constructor(page: Page) {
    this.page = page;

    // Initialize locators with CSS selectors
    this.heading = page.getByRole("heading", { name: /^Shopping Cart/ });
    this.productRows = page.locator("#content .table-responsive tbody tr");
    this.quantityFields = page.locator("#content input[name^='quantity']");
    this.totalRow = page.getByRole("row").filter({ hasText: "Total:" }).last();
  }

  /**
   * Checks whether the shopping cart page is displayed
   * @returns Promise<boolean>
   */
  async isCartPageExists(): Promise<boolean> {
    return this.heading.isVisible();
  }

  /**
   * Checks whether the selected product is in the cart
   * @param productName - Expected product name
   * @returns Promise<boolean>
   */
  async hasProduct(productName: string): Promise<boolean> {
    return this.productRows.getByRole("link", { name: productName, exact: true }).first().isVisible();
  }

  /**
   * Gets the quantity shown for the product
   * @returns Promise<string>
   */
  async getQuantity(): Promise<string> {
    return (await this.quantityFields.first().inputValue()).trim();
  }

  /**
   * Gets the unit price for the selected product
   * @param productName - Expected product name
   * @returns Promise<string>
   */
  async getProductPrice(productName: string): Promise<string> {
    const productRow = this.productRows.filter({
      has: this.page.getByRole("link", { name: productName, exact: true })
    });
    return (await productRow.getByRole("cell").nth(4).textContent())?.trim() ?? "";
  }

  /**
   * Gets the applicable cart total
   * @returns Promise<string>
   */
  async getTotal(): Promise<string> {
    return (await this.totalRow.getByRole("cell").last().textContent())?.trim() ?? "";
  }
}
