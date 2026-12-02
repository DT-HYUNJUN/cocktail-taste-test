import { SCREENSHOT_FILENAMES, type ScreenshotFilename } from "../../apps/web/portfolio/helpers/paths";

const screenshotWidths = {
  "landing-desktop.png": 1800,
  "landing-mobile.png": 780,
  "assessment-single.png": 780,
  "assessment-multiple.png": 780,
  "result-desktop.png": 1800,
  "result-mobile.png": 780,
  "taste-profile.png": 700,
  "recommendation.png": 700,
  "recommendation-reasons.png": 700,
  "share-image.png": 1200,
  "shared-result.png": 780,
  "error-retry.png": 780,
  "loading.png": 780,
} satisfies Record<ScreenshotFilename, number>;

export const HERO_SIZE = { width: 1600, height: 900 };
export const WEBP_QUALITY = 90;

export const PORTFOLIO_ASSETS = [
  { filename: "hero.png", maxWidth: HERO_SIZE.width, optional: true },
  ...SCREENSHOT_FILENAMES.map((filename) => ({
    filename,
    maxWidth: screenshotWidths[filename],
    optional: false,
  })),
] as const;
