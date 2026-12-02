import { defineConfig } from "@playwright/test";
import path from "node:path";

const baseURL = process.env.PORTFOLIO_BASE_URL ?? "https://www.cocktailtaste.site";

export default defineConfig({
  testDir: ".",
  testMatch: ["**/*.screenshots.spec.ts"],
  fullyParallel: false,
  forbidOnly: true,
  retries: 0,
  workers: 1,
  timeout: 60_000,
  expect: { timeout: 15_000 },
  reporter: [
    ["list"],
    [path.join(__dirname, "reporters", "publish-screenshots.ts")],
  ],
  globalSetup: path.join(__dirname, "setup", "prepare-output.ts"),
  use: {
    baseURL,
    browserName: "chromium",
    colorScheme: "light",
    locale: "ko-KR",
    timezoneId: "Asia/Seoul",
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
    video: "off",
  },
  outputDir: "test-results/portfolio",
});
