import { Page, Locator } from "@playwright/test";

export class SearchPage {
  private readonly page: Page;

  // Locators
  private readonly heading: Locator;
  private readonly productLinks: Locator;

  constructor(page: Page) {
    this.page = page;

    // Initialize locators with CSS selectors
    this.heading = page.getByRole("heading", { name: /^Search/ });
    this.productLinks = page.locator(".product-thumb h4 a");
  }

  /**
   * Checks whether the search results page is displayed
   * @returns Promise<boolean>
   */
  async isSearchPageExists(): Promise<boolean> {
    return this.heading.isVisible();
  }

  /**
   * Checks whether the exact product appears in search results
   * @param productName - Expected product name
   * @returns Promise<boolean>
   */
  async hasProduct(productName: string): Promise<boolean> {
    return this.productLinks.getByText(productName, { exact: true }).first().isVisible();
  }

  /**
   * Gets the displayed product names from search results
   * @returns Promise<string[]>
   */
  async getProductNames(): Promise<string[]> {
    const productNames = await this.productLinks.allTextContents();
    return productNames.map((productName) => productName.trim());
  }

  /**
   * Opens an exact matching product
   * @param productName - Product name to open
   * @returns Promise<ProductPage>
   */
  async openProduct(productName: string): Promise<import("./ProductPage").ProductPage> {
    await this.productLinks.getByText(productName, { exact: true }).click();
    const { ProductPage } = await import("./ProductPage");
    return new ProductPage(this.page);
  }
}
