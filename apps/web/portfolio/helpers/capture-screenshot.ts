import { expect, type Locator, type Page } from "@playwright/test";
import path from "node:path";

import { SCREENSHOT_STAGE_DIR, type ScreenshotFilename } from "./paths";

async function waitForVisualAssets(page: Page) {
  await page.evaluate(async () => {
    await document.fonts?.ready;
    await Promise.all(
      [...document.images].map((image) => {
        if (image.complete) return Promise.resolve();
        return new Promise<void>((resolve) => {
          image.addEventListener("load", () => resolve(), { once: true });
          image.addEventListener("error", () => resolve(), { once: true });
        });
      }),
    );
  });
}

export async function capturePage(page: Page, fileName: ScreenshotFilename, fullPage = false) {
  await waitForVisualAssets(page);
  await page.screenshot({
    path: path.join(SCREENSHOT_STAGE_DIR, fileName),
    fullPage,
    animations: "disabled",
    caret: "hide",
    scale: "device",
  });
}

export async function captureLocator(page: Page, locator: Locator, fileName: ScreenshotFilename) {
  await expect(locator).toBeVisible();
  await waitForVisualAssets(page);
  await locator.screenshot({
    path: path.join(SCREENSHOT_STAGE_DIR, fileName),
    animations: "disabled",
    caret: "hide",
    scale: "device",
  });
}
