import path from "node:path";

export const WEB_ROOT = path.resolve(__dirname, "../..");
export const REPOSITORY_ROOT = path.resolve(WEB_ROOT, "../..");
export const SCREENSHOT_STAGE_DIR = path.join(WEB_ROOT, "test-results", "portfolio-staging");
export const SCREENSHOT_OUTPUT_DIR = path.join(REPOSITORY_ROOT, "docs", "assets", "readme");

const recommendationScreenshots = ["recommendation.png", "recommendation-reasons.png"] as const;

const productionScreenshots = [
  "landing-desktop.png",
  "landing-mobile.png",
  "assessment-single.png",
  "assessment-multiple.png",
  "result-desktop.png",
  "result-mobile.png",
  "taste-profile.png",
  "share-image.png",
  ...recommendationScreenshots,
] as const;

const controlledScreenshots = [
  "shared-result.png",
  "error-retry.png",
  "loading.png",
] as const;

export const SCREENSHOT_FILENAMES = [...productionScreenshots, ...controlledScreenshots] as const;

export const SCREENSHOT_GROUPS = {
  "@production": productionScreenshots,
  "@controlled": controlledScreenshots,
  "@recommendation": recommendationScreenshots,
};

export type ScreenshotFilename = (typeof SCREENSHOT_FILENAMES)[number];
