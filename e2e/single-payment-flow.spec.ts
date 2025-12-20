import { test, expect } from "@playwright/test";

test.describe("Summary Page Tests", () => {
  test("should load summary page", async ({ page }) => {
    await page.goto("/summary");
    await expect(page).toHaveURL("/summary");
  });

  test("should have back button on summary page", async ({ page }) => {
    await page.goto("/summary");
    const backButton = page.getByRole("button", { name: /volver|back|atrás/i });
    await expect(backButton).toBeVisible();
  });
});
