import { createHash, randomUUID } from "node:crypto";
import { lstat, mkdir, open, readFile, rename, unlink } from "node:fs/promises";
import path from "node:path";
import sharp, { type Sharp } from "sharp";

import { HERO_SIZE, PORTFOLIO_ASSETS, WEBP_QUALITY } from "./image-manifest";

type Dimensions = { width: number; height: number };
type Asset = (typeof PORTFOLIO_ASSETS)[number];
type Result = {
  filename: string;
  status: "PASS" | "FAIL" | "SKIP";
  missing?: boolean;
  original?: Dimensions;
  output?: Dimensions;
  pngBytes?: number;
  webpBytes?: number;
  hashMatches?: boolean;
  detail?: string;
};

const sha256 = (bytes: Buffer) => createHash("sha256").update(bytes).digest("hex");
const errorMessage = (error: unknown) => error instanceof Error ? error.message : String(error);
const isFsError = (error: unknown, code: string) =>
  error instanceof Error && "code" in error && error.code === code;

async function fileStatus(filename: string) {
  try {
    return await lstat(filename);
  } catch (error) {
    if (!isFsError(error, "ENOENT")) throw error;
  }
}

async function fitHero(image: Sharp) {
  const { data, info } = await image
    .resize({ ...HERO_SIZE, fit: "inside", withoutEnlargement: true })
    .toColourspace("srgb")
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  // Use the actual resized dimensions to calculate the smallest exact 16:9 canvas.
  const units = Math.max(Math.ceil(info.width / 16), Math.ceil(info.height / 9));
  const expected = { width: units * 16, height: units * 9 };
  const extraWidth = expected.width - info.width;
  const extraHeight = expected.height - info.height;
  const left = Math.floor(extraWidth / 2);
  const top = Math.floor(extraHeight / 2);
  const padded = sharp(data, { raw: info }).extend({
    left,
    right: extraWidth - left,
    top,
    bottom: extraHeight - top,
    background: { r: 0, g: 0, b: 0, alpha: 0 },
  });

  return { image: padded, expected };
}

async function encode(input: Sharp, original: Dimensions, asset: Asset) {
  const width = Math.min(original.width, asset.maxWidth);
  const height = Math.max(1, Math.round((original.height * width) / original.width));
  const { image, expected } = asset.filename === "hero.png"
    ? await fitHero(input)
    : { image: input.resize({ width, withoutEnlargement: true }), expected: { width, height } };

  const webp = await image
    .withIccProfile("srgb")
    .webp({ quality: WEBP_QUALITY, alphaQuality: 100, smartSubsample: true })
    .toBuffer();
  return { webp, expected };
}

async function validateWebp(filename: string, expected: Dimensions, heightTolerance: number) {
  // Decode the staged bytes, including pixel data, before they replace an existing output.
  const image = sharp(await readFile(filename));
  const metadata = await image.metadata();
  const { info } = await image.raw().toBuffer({ resolveWithObject: true });
  if (metadata.format !== "webp" || info.width !== expected.width
    || Math.abs(info.height - expected.height) > heightTolerance) {
    throw new Error(`Invalid WebP output (${metadata.format}, ${info.width} × ${info.height})`);
  }
  return { width: info.width, height: info.height, hasAlpha: metadata.hasAlpha };
}

async function optimizeAsset(asset: Asset, directory: string, outputDirectory: string): Promise<Result> {
  const filename = asset.filename.replace(/\.png$/, ".webp");
  const result: Result = { filename, status: "FAIL" };
  const source = path.join(directory, asset.filename);
  const destination = path.join(outputDirectory, filename);
  let staged: string | undefined;
  try {
    const sourceStatus = await fileStatus(source);
    if (!sourceStatus) {
      return { ...result, missing: true, status: asset.optional ? "SKIP" : "FAIL", detail: `Missing input. Place ${asset.filename} in docs/assets/readme/.` };
    }
    if (!sourceStatus.isFile()) throw new Error("Input must be a regular PNG file");

    const bytes = await readFile(source);
    result.pngBytes = bytes.length;
    const before = sha256(bytes);
    let converted: { staged: string; output: Dimensions; webpBytes: number } | undefined;
    try {
      const image = sharp(bytes);
      const metadata = await image.metadata();
      if (metadata.format !== "png") throw new Error(`Expected PNG input, got ${metadata.format}`);
      const original = { width: metadata.width, height: metadata.height };
      result.original = original;

      const { webp, expected } = await encode(image, original, asset);
      const temporary = path.join(outputDirectory, `.${randomUUID()}.tmp`);
      const file = await open(temporary, "wx");
      staged = temporary;
      try {
        await file.writeFile(webp);
      } finally {
        await file.close();
      }

      const decoded = await validateWebp(staged, expected, asset.filename === "hero.png" ? 0 : 1);
      if (metadata.hasAlpha && !decoded.hasAlpha && !(await sharp(bytes).stats()).isOpaque) {
        throw new Error("WebP lost source transparency");
      }
      converted = {
        staged,
        output: { width: decoded.width, height: decoded.height },
        webpBytes: webp.length,
      };
    } catch (error) {
      result.detail = errorMessage(error);
    }

    result.hashMatches = false;
    result.hashMatches = sha256(await readFile(source)) === before;
    if (!result.hashMatches) throw new Error("Source PNG SHA-256 changed during optimization");
    if (!converted) return result;

    const destinationStatus = await fileStatus(destination);
    if (destinationStatus && !destinationStatus.isFile()) throw new Error("Output must be a regular file");
    await rename(converted.staged, destination);
    staged = undefined;
    return { ...result, status: "PASS", output: converted.output, webpBytes: converted.webpBytes };
  } catch (error) {
    result.detail = errorMessage(error);
    return result;
  } finally {
    if (staged) await unlink(staged);
  }
}

export async function optimizePortfolioImages(directory: string) {
  const outputDirectory = path.join(directory, "optimized");
  await mkdir(outputDirectory, { recursive: true });
  if (!(await lstat(outputDirectory)).isDirectory()) throw new Error("optimized/ must be a regular directory");

  const results: Result[] = [];
  for (const asset of PORTFOLIO_ASSETS) {
    results.push(await optimizeAsset(asset, directory, outputDirectory));
  }
  return results;
}

export const reduction = (pngBytes: number, webpBytes: number) => ((pngBytes - webpBytes) / pngBytes) * 100;

export function formatReport(results: Result[]) {
  const dimension = (value?: Dimensions) => value ? `${value.width} × ${value.height}` : "—";
  const percentage = (original: number | undefined, output: number | undefined) =>
    original && output !== undefined ? `${reduction(original, output).toFixed(2)}%` : "—";
  const passed = results.filter(({ status }) => status === "PASS");
  const failed = results.filter(({ status }) => status === "FAIL");
  const skipped = results.filter(({ status }) => status === "SKIP");
  const present = results.filter(({ missing }) => !missing);
  const originals = present.reduce((sum, row) => sum + (row.pngBytes ?? 0), 0);
  const matchedOriginals = passed.reduce((sum, row) => sum + (row.pngBytes ?? 0), 0);
  const webpTotal = passed.reduce((sum, row) => sum + (row.webpBytes ?? 0), 0);
  const hashes = present.filter(({ hashMatches }) => hashMatches === true).length;

  return [
    "| Filename | Original Resolution | Output Resolution | PNG Size (B) | WebP Size (B) | Reduction | Status |",
    "| --- | --- | --- | ---: | ---: | ---: | --- |",
    ...results.map((row) => `| ${row.filename} | ${dimension(row.original)} | ${dimension(row.output)} | ${row.pngBytes ?? "—"} | ${row.webpBytes ?? "—"} | ${percentage(row.pngBytes, row.webpBytes)} | ${row.status} |`),
    "",
    ...results.filter(({ detail }) => detail).map((row) => `${row.status} ${row.filename}: ${row.detail}`),
    `Expected ${results.length}, present ${present.length}, missing ${results.length - present.length}, passed ${passed.length}, failed ${failed.length}, skipped ${skipped.length}`,
    `PNG input total ${originals} B. Successful pairs ${matchedOriginals} B → ${webpTotal} B (${percentage(matchedOriginals, webpTotal)} reduction).`,
    `Source PNG SHA-256 verified ${hashes}/${present.length}.`,
  ].join("\n");
}
