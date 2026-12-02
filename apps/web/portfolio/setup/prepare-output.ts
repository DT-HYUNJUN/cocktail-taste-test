import { mkdir, rm } from "node:fs/promises";

import { SCREENSHOT_STAGE_DIR } from "../helpers/paths";

export default async function prepareOutput() {
  await rm(SCREENSHOT_STAGE_DIR, { recursive: true, force: true });
  await mkdir(SCREENSHOT_STAGE_DIR, { recursive: true });
}
