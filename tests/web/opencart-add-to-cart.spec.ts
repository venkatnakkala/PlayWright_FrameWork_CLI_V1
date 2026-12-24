/**
 * Test Case: Add a product to the OpenCart shopping cart
 *
 * Tags: @master @sanity @regression @web
 *
 * Steps:
 * 1) Open the application
 * 2) Search for a known product
 * 3) Open the product details page
 * 4) Verify product details are displayed
 * 5) Set the requested quantity
 * 6) Add the product to the cart
 * 7) Verify the success confirmation
 * 8) Open the shopping cart
 * 9) Verify the selected product is present
 * 10) Verify the requested quantity
 */

import { test, expect } from "../../fixtures/pageFixtures";
import { Helper } from "../../utils/helper";

test("Add product to cart flow @master @sanity @regression @web", async ({
  homePage,
  searchPage,
  productPage,
  cartPage
}) => {
  const { productName, productQuantity } = Helper.getProductDetails();

  await test.step("1) Open the application", async () => {
    expect(await homePage.isHomePageExists()).toBeTruthy();
  });

  await test.step("2) Search for a valid known product", async () => {
    await homePage.searchProduct(productName);
    expect(await searchPage.isSearchPageExists()).toBeTruthy();
    expect(await searchPage.hasProduct(productName)).toBeTruthy();
  });

  await test.step("3) Open the product details page", async () => {
    await searchPage.openProduct(productName);
  });

  await test.step("4) Verify that product details are displayed", async () => {
    expect(await productPage.isProductPageExists()).toBeTruthy();
  });

  await test.step("5) Set the requested quantity", async () => {
    await productPage.setQuantity(productQuantity);
  });

  await test.step("6) Click Add to Cart", async () => {
    await productPage.addToCart();
  });

  await test.step("7) Verify the product-added confirmation", async () => {
    expect(await productPage.isSuccessMessageVisible()).toBeTruthy();
  });

  await test.step("8) Open the shopping cart", async () => {
    await productPage.openCart();
    expect(await cartPage.isCartPageExists()).toBeTruthy();
  });

  await test.step("9) Verify that the selected product is present", async () => {
    expect(await cartPage.hasProduct(productName)).toBeTruthy();
  });

  await test.step("10) Verify the displayed quantity", async () => {
    expect(await cartPage.getQuantity()).toBe(productQuantity);
  });

  console.log("✅ Add product to cart flow completed successfully!");
});
