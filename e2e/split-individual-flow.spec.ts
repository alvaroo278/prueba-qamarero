import { test, expect } from "@playwright/test";

test.describe("Split Individual Flow", () => {
  test("should load split individual page", async ({ page }) => {
    await page.goto("/split-individual");
    await expect(page).toHaveURL("/split-individual");
  });

  test("should have back button on split individual page", async ({ page }) => {
    await page.goto("/split-individual");
    const backButton = page.getByRole("button", { name: /volver|back|atrás/i });
    await expect(backButton).toBeVisible();
  });
});
