import { realpathSync } from "node:fs";
import { mkdir, mkdtemp, readFile, readdir, realpath, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import sharp from "sharp";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { PORTFOLIO_ASSETS } from "./image-manifest";
import { formatReport, optimizePortfolioImages, reduction } from "./optimize-images";

const temporaryRoot = realpathSync(tmpdir());
let directory: string;
const source = (name: string) => path.join(directory, name);
const output = (name: string) => path.join(directory, "optimized", name);

function pixels(width: number, height: number, alpha = 1) {
  return sharp({ create: { width, height, channels: 4, background: { r: 196, g: 60, b: 114, alpha } } });
}

beforeEach(async () => {
  directory = await mkdtemp(path.join(temporaryRoot, "cocktail-portfolio-"));
});

afterEach(async () => {
  const target = await realpath(directory);
  if (path.dirname(target) !== temporaryRoot || !path.basename(target).startsWith("cocktail-portfolio-")) {
    throw new Error("Unexpected fixture directory");
  }
  await rm(target, { force: true, recursive: true });
});

describe("portfolio image optimization", () => {
  it("lists exactly 14 distinct PNG inputs with safe filenames and a single optional Hero", () => {
    const names = PORTFOLIO_ASSETS.map(({ filename }) => filename);
    expect(names).toHaveLength(14);
    expect(new Set(names).size).toBe(14);
    expect(names.every((name) => /^[a-z-]+\.png$/.test(name))).toBe(true);
    expect(PORTFOLIO_ASSETS.filter(({ optional }) => optional).map(({ filename }) => filename)).toEqual(["hero.png"]);
  });

  it("downsizes a long transparent PNG proportionally and leaves smaller dimensions unchanged", async () => {
    await pixels(900, 1800, 0.5).png().toFile(source("result-mobile.png"));
    await pixels(40, 70).png().toFile(source("landing-mobile.png"));

    const results = await optimizePortfolioImages(directory);

    expect(results.find(({ filename }) => filename === "result-mobile.webp")).toMatchObject({
      status: "PASS", original: { width: 900, height: 1800 }, output: { width: 780, height: 1560 }, hashMatches: true,
    });
    expect(await sharp(await readFile(output("result-mobile.webp"))).metadata()).toMatchObject({ format: "webp", hasAlpha: true });
    expect(results.find(({ filename }) => filename === "landing-mobile.webp")).toMatchObject({
      status: "PASS", output: { width: 40, height: 70 },
    });
  });

  it("reports missing, corrupt and mislabeled PNG input without replacing an existing WebP", async () => {
    await mkdir(path.dirname(output("landing-mobile.webp")));
    await pixels(30, 40).webp().toFile(output("landing-mobile.webp"));
    const previous = await readFile(output("landing-mobile.webp"));
    await writeFile(source("landing-mobile.png"), Buffer.from("broken PNG"));
    await pixels(30, 40).jpeg().toFile(source("assessment-single.png"));

    const results = await optimizePortfolioImages(directory);
    const byName = (filename: string) => results.find((row) => row.filename === filename);

    expect(byName("hero.webp")).toMatchObject({ status: "SKIP", missing: true });
    expect(byName("result-desktop.webp")).toMatchObject({ status: "FAIL", missing: true });
    expect(byName("landing-mobile.webp")).toMatchObject({ status: "FAIL", hashMatches: true });
    expect(byName("assessment-single.webp")).toMatchObject({ status: "FAIL", detail: "Expected PNG input, got jpeg" });
    expect(await readFile(output("landing-mobile.webp"))).toEqual(previous);
    expect(await readdir(path.dirname(output("landing-mobile.webp")))).toEqual(["landing-mobile.webp"]);
  });

  it("preserves all original bytes and publishes 14 valid images on repeat runs", async () => {
    const originals = await Promise.all(PORTFOLIO_ASSETS.map(async ({ filename }) => {
      const png = await pixels(48, 27).png().toBuffer();
      await writeFile(source(filename), png);
      return png;
    }));
    await mkdir(path.dirname(output("reference.txt")));
    await writeFile(output("reference.txt"), "Keep this file");

    const first = await optimizePortfolioImages(directory);
    const bytes = await Promise.all(first.map(({ filename }) => readFile(output(filename))));
    const second = await optimizePortfolioImages(directory);

    expect(first).toHaveLength(14);
    expect(first.every(({ status, hashMatches }) => status === "PASS" && hashMatches)).toBe(true);
    expect(second).toEqual(first);
    expect(await Promise.all(second.map(({ filename }) => readFile(output(filename))))).toEqual(bytes);
    expect(await Promise.all(PORTFOLIO_ASSETS.map(({ filename }) => readFile(source(filename))))).toEqual(originals);
    expect(await readdir(path.dirname(output("reference.txt")))).toHaveLength(15);
    expect(await readFile(output("reference.txt"), "utf8")).toBe("Keep this file");
    expect(formatReport(second)).toContain("Source PNG SHA-256 verified 14/14.");
  });

  it("pads a small Hero to 16:9 without enlarging or cropping its pixels", async () => {
    await pixels(37, 33).png().toFile(source("hero.png"));
    const [hero] = await optimizePortfolioImages(directory);
    expect(hero).toMatchObject({ status: "PASS", output: { width: 64, height: 36 } });

    const { data, info } = await sharp(await readFile(output("hero.webp"))).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
    const alphaAt = (x: number, y: number) => data[(y * info.width + x) * 4 + 3];
    expect([alphaAt(12, 1), alphaAt(13, 1), alphaAt(49, 33), alphaAt(50, 33), alphaAt(49, 34)])
      .toEqual([0, 255, 255, 0, 0]);
  });

  it("fits an oversized Hero inside 1600 × 900", async () => {
    await pixels(1800, 1000).png().toFile(source("hero.png"));
    const [hero] = await optimizePortfolioImages(directory);
    expect(hero).toMatchObject({ status: "PASS", output: { width: 1600, height: 900 } });
  });

  it("reports both positive and negative reductions from actual byte counts", () => {
    expect(reduction(100, 25)).toBe(75);
    expect(reduction(100, 140)).toBe(-40);
  });
});
