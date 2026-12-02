import type { FullResult, Reporter } from "@playwright/test/reporter";
import { copyFile, mkdir, readdir } from "node:fs/promises";
import path from "node:path";

import { SCREENSHOT_FILENAMES, SCREENSHOT_GROUPS, SCREENSHOT_OUTPUT_DIR, SCREENSHOT_STAGE_DIR } from "../helpers/paths";

export default class PublishScreenshotsReporter implements Reporter {
  async onEnd(result: FullResult) {
    if (process.argv.includes("--list")) return;

    if (result.status !== "passed") {
      console.log(`Portfolio screenshots were not published because the run ended with status: ${result.status}.`);
      return;
    }

    const stagedFiles = new Set(await readdir(SCREENSHOT_STAGE_DIR));
    const grepIndex = process.argv.indexOf("--grep");
    const grep = grepIndex >= 0 ? process.argv[grepIndex + 1] : undefined;
    const selectedGroup = Object.entries(SCREENSHOT_GROUPS).find(([tag]) => tag === grep);
    const expectedScreenshots = selectedGroup?.[1] ?? SCREENSHOT_FILENAMES;
    const missingScreenshots = expectedScreenshots.filter((fileName) => !stagedFiles.has(fileName));

    if (missingScreenshots.length > 0) {
      throw new Error(`Portfolio run passed without producing: ${missingScreenshots.join(", ")}`);
    }

    await mkdir(SCREENSHOT_OUTPUT_DIR, { recursive: true });
    await Promise.all(
      expectedScreenshots.map((fileName) =>
        copyFile(path.join(SCREENSHOT_STAGE_DIR, fileName), path.join(SCREENSHOT_OUTPUT_DIR, fileName)),
      ),
    );

    console.log(`Published ${expectedScreenshots.length} portfolio screenshot(s) to ${SCREENSHOT_OUTPUT_DIR}.`);
  }
}
