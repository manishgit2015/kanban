import { test, expect } from "@playwright/test";

test("kanban renders and allows adding a card", async ({ page }) => {
  await page.goto("/");

  const columns = page.locator(".column");
  await expect(columns).toHaveCount(5);

  const firstColumn = columns.nth(0);
  await firstColumn.locator(".column-header .icon-btn").click();
  await firstColumn.getByPlaceholder("Card title").fill("Playwright Card");
  await firstColumn.getByPlaceholder("Details").fill("Added via e2e test");
  await firstColumn.getByRole("button", { name: "Add card" }).click();

  await expect(firstColumn.locator(".card-item", { hasText: "Playwright Card" })).toBeVisible();
});
