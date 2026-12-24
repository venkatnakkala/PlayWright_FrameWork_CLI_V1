/**
 * Test Case: OpenCart product search
 *
 * Tags: @master @sanity @regression @web
 *
 * Steps:
 * 1) Open the application
 * 2) Locate the main product search field
 * 3) Enter a known product name
 * 4) Submit the search
 * 5) Verify the search results page
 * 6) Verify the expected product appears
 * 7) Verify the displayed name matches exactly
 */

import { test, expect } from "../../fixtures/pageFixtures";
import { Helper } from "../../utils/helper";

test("Product search flow @master @sanity @regression @web", async ({ homePage, searchPage }) => {
  const { productName } = Helper.getProductDetails();

  await test.step("1) Open the application", async () => {
    expect(await homePage.isHomePageExists()).toBeTruthy();
  });

  await test.step("2) Locate the main product search field", async () => {
    expect(await homePage.isSearchFieldVisible()).toBeTruthy();
  });

  await test.step("3) Enter the known product name", async () => {
    await homePage.enterSearchTerm(productName);
  });

  await test.step("4) Submit the search", async () => {
    await homePage.submitSearch();
  });

  await test.step("5) Verify the search results page is displayed", async () => {
    expect(await searchPage.isSearchPageExists()).toBeTruthy();
  });

  await test.step("6) Verify the expected product appears in results", async () => {
    expect(await searchPage.hasProduct(productName)).toBeTruthy();
  });

  await test.step("7) Verify the displayed product name matches the search", async () => {
    expect(await searchPage.getProductNames()).toContain(productName);
  });

  console.log("✅ Product search flow completed successfully!");
});
