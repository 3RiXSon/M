import { expect, test } from "@playwright/test";

test("landing page presents core SaaS value", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: /Create invitations/i })).toBeVisible();
  await expect(page.getByText(/AI Virtual Invitation Creator/i)).toBeVisible();
});
