import { test, expect } from "@playwright/test";

test.describe("Basic Navigation Tests", () => {
  test("should load the homepage", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("text=Terraza Norte")).toBeVisible();
  });

  test("should navigate to method selector", async ({ page }) => {
    await page.goto("/");
    const splitButton = page.getByRole("button", { name: /dividir|split/i });
    await splitButton.click();
    await expect(page).toHaveURL("/method-selector");
  });

  test("should display order items on overview", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("text=/pizza/i")).toBeVisible();
    await expect(page.locator("text=/€/").first()).toBeVisible();
  });

  test("should access all pages directly via URL", async ({ page }) => {
    await page.goto("/method-selector");
    await expect(page).toHaveURL("/method-selector");

    await page.goto("/split-equal");
    await expect(page).toHaveURL("/split-equal");

    await page.goto("/split-individual");
    await expect(page).toHaveURL("/split-individual");

    await page.goto("/summary");
    await expect(page).toHaveURL("/summary");
  });

  test("should have correct page title", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveTitle(/Vite/);
  });
});
