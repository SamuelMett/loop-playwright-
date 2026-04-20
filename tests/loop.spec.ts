import { test, expect } from "@playwright/test";
import { testData } from "./testData";

// toggle this for demo vs fast execution
const DEMO_MODE = true;

test.describe("Loop Technical Evaluation", () => {
  for (const data of testData) {
    test(data.name, async ({ page }) => {
      await page.goto("https://animated-gingersnap-8cf7f2.netlify.app/");

      // Login
      await page.locator('input[type="text"]').fill("admin");
      await page.locator('input[type="password"]').fill("password123");

      if (DEMO_MODE) await page.waitForTimeout(1000);

      await page.getByRole("button", { name: /sign in/i }).click();

      if (DEMO_MODE) await page.waitForTimeout(2000);

      // Navigate to board
      await page
        .getByRole("button", { name: new RegExp(data.board, "i") })
        .click();

      if (DEMO_MODE) await page.waitForTimeout(2000);

      // Find task card
      const taskCard = page.locator("div.rounded-lg.border").filter({
        has: page.getByText(data.task, { exact: true }),
      });

      await expect(taskCard).toBeVisible();

      // Demo highlight
      if (DEMO_MODE) {
        await taskCard.evaluate((el) => {
          el.style.border = "3px solid red";
        });
        await page.waitForTimeout(1500);
      }

      // Verify column
      await expect(
        taskCard.locator("xpath=ancestor::div").first()
      ).toContainText(data.column);

      // Verify tags
      for (const tag of data.tags) {
        const tagEl = taskCard.getByText(tag, { exact: true });

        await expect(tagEl).toBeVisible();

        if (DEMO_MODE) {
          await tagEl.evaluate((el) => {
            el.style.backgroundColor = "yellow";
          });
          await page.waitForTimeout(800);
        }
      }

      if (DEMO_MODE) await page.waitForTimeout(2000);
    });
  }
});