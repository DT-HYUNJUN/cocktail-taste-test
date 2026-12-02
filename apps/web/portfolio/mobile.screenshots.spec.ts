import { expect, test } from "@playwright/test";
import { readFile } from "node:fs/promises";
import path from "node:path";

import { PORTFOLIO_SHARED_RESULT_RESPONSE } from "./fixtures/recommendation-response";
import { captureLocator, capturePage } from "./helpers/capture-screenshot";
import { completeAssessment, reachPreferredFlavors, selectMultipleAnswer, selectSingleAnswer, startAssessment, submitAssessment } from "./helpers/complete-assessment";
import { SCREENSHOT_STAGE_DIR } from "./helpers/paths";

test.use({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 2,
  isMobile: true,
  hasTouch: true,
});

test("SS-02 @production captures the mobile landing viewport", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("link", { name: "내 칵테일 찾기" })).toBeVisible();
  await capturePage(page, "landing-mobile.png");
});

test("SS-03 @production captures a selected single-choice answer", async ({ page }) => {
  await startAssessment(page);
  await selectSingleAnswer(page, "medium");
  await expect(page.locator('input[type="radio"][value="medium"]')).toBeChecked();
  await capturePage(page, "assessment-single.png", true);
});

test("SS-04 @production captures two selected preferred flavors", async ({ page }) => {
  await startAssessment(page);
  await reachPreferredFlavors(page);
  await selectMultipleAnswer(page, "citrus");
  await selectMultipleAnswer(page, "herbal");
  await expect(page.locator('input[type="checkbox"]:checked')).toHaveCount(2);
  await capturePage(page, "assessment-multiple.png", true);
});

test("SS-06, SS-07, SS-09 @production captures the result, profile and generated share image", async ({ page }) => {
  await completeAssessment(page);

  await capturePage(page, "result-mobile.png", true);
  await captureLocator(page, page.getByRole("region", { name: "나의 취향 프로필" }), "taste-profile.png");

  const downloadPromise = page.waitForEvent("download");
  await page.getByRole("button", { name: "이미지 저장" }).click();
  const download = await downloadPromise;
  const shareImagePath = path.join(SCREENSHOT_STAGE_DIR, "share-image.png");
  await download.saveAs(shareImagePath);

  const signature = (await readFile(shareImagePath)).subarray(0, 8);
  expect([...signature]).toEqual([137, 80, 78, 71, 13, 10, 26, 10]);
});

test("SS-08, SS-13 @production @recommendation captures the cocktail information and taste matches", async ({ page }) => {
  await completeAssessment(page);

  const cocktailName = await page.getByRole("heading", { level: 1 }).innerText();
  const recommendation = page.getByRole("region", { name: cocktailName, exact: true });
  const cocktailImage = recommendation.getByRole("img", { name: `${cocktailName} 칵테일`, exact: true });
  const loadingImage = recommendation.getByRole("status", { name: "칵테일 이미지 불러오는 중" });
  const reasons = page.getByRole("region", { name: "취향 포인트", exact: true });

  await expect(loadingImage).toBeHidden();
  await expect(cocktailImage).toBeVisible();
  await cocktailImage.evaluate((image: HTMLImageElement) => image.decode());
  await expect(reasons.getByRole("list")).toBeVisible();

  await captureLocator(page, recommendation, "recommendation.png");
  await captureLocator(page, reasons, "recommendation-reasons.png");
});

test("SS-10 @controlled captures a shared result without creating production data", async ({ page }) => {
  await page.route("**/api/shared-results/portfolio-screenshot", (route) =>
    route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify(PORTFOLIO_SHARED_RESULT_RESPONSE),
    }),
  );

  await page.goto("/results/portfolio-screenshot");
  await expect(page.getByText("친구와 가장 잘 어울리는 칵테일은", { exact: true })).toBeVisible();
  await capturePage(page, "shared-result.png", true);
});

test("SS-11 @controlled captures the recommendation error and retry UI", async ({ page }) => {
  await page.route("**/api/recommendations", (route) =>
    route.fulfill({
      status: 502,
      contentType: "application/json",
      body: JSON.stringify({ message: "temporary portfolio capture failure" }),
    }),
  );

  await startAssessment(page);
  await submitAssessment(page);
  const retryButton = page.getByRole("button", { name: "다시 시도" });
  await expect(retryButton).toBeVisible();
  await retryButton.scrollIntoViewIfNeeded();
  await capturePage(page, "error-retry.png");
});

test("SS-12 @controlled captures the recommendation loading UI", async ({ page }) => {
  await page.route("**/api/recommendations", () => new Promise(() => undefined));

  await startAssessment(page);
  await submitAssessment(page);
  await expect(page.getByRole("status", { name: "칵테일 취향 분석 중" })).toBeVisible();
  await capturePage(page, "loading.png");
});

