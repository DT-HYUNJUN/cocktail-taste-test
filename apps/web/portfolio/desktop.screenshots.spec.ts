import { expect, test } from "@playwright/test";

import { capturePage } from "./helpers/capture-screenshot";
import { completeAssessment } from "./helpers/complete-assessment";

test.use({
  viewport: { width: 1440, height: 900 },
  deviceScaleFactor: 2,
  isMobile: false,
  hasTouch: false,
});

test("SS-01 @production captures the desktop landing viewport", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("link", { name: "내 칵테일 찾기" })).toBeVisible();
  await capturePage(page, "landing-desktop.png");
});

test("SS-05 @production captures the complete desktop result", async ({ page }) => {
  await completeAssessment(page);
  await capturePage(page, "result-desktop.png", true);
});
