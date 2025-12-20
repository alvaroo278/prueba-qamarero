import { test, expect } from "@playwright/test";

test.describe("Split Equally Flow", () => {
  test("should load split equal page", async ({ page }) => {
    await page.goto("/split-equal");
    await expect(page).toHaveURL("/split-equal");
  });

  test("should have back button on split equal page", async ({ page }) => {
    await page.goto("/split-equal");
    const backButton = page.getByRole("button", { name: /volver|back|atrás/i });
    await expect(backButton).toBeVisible();
  });
});
