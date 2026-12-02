import { realpath } from "node:fs/promises";
import path from "node:path";

import { REPOSITORY_ROOT, SCREENSHOT_OUTPUT_DIR } from "../../apps/web/portfolio/helpers/paths";
import { formatReport, optimizePortfolioImages } from "./optimize-images";

async function run() {
  const root = await realpath(REPOSITORY_ROOT);
  const directory = await realpath(SCREENSHOT_OUTPUT_DIR);
  if (directory !== path.join(root, "docs", "assets", "readme")) {
    throw new Error("Portfolio assets must be inside docs/assets/readme/ in this repository");
  }

  const results = await optimizePortfolioImages(directory);
  console.log(formatReport(results));
  if (results.some(({ status }) => status === "FAIL")) process.exitCode = 1;
}

run().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});
