import { expect, test } from "@playwright/test";

// spectra-scenario: nuxt-integration / Production build with no other head usage
test("Nuxt production build starts without client errors", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    // Only startup failures: Google's own widgets also write to the console
    if (message.text().includes("NUXT_E")) errors.push(message.text());
  });

  await page.goto("http://localhost:3457/", { waitUntil: "networkidle" });

  expect(errors).toEqual([]);
  await expect(page.getByRole("heading", { name: "Checkbox" })).toBeVisible();
  await expect(page.locator('script[src*="/recaptcha/api.js"]')).toHaveCount(1);
});
