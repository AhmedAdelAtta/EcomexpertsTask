import { readFile } from "node:fs/promises";

async function readJson(filename) {
  const fileUrl = new URL(`../src/data/${filename}`, import.meta.url);

  const content = await readFile(fileUrl, "utf8");

  return JSON.parse(content);
}

export async function getBundleData() {
  const [products, steps, initialBundle, settings] = await Promise.all([
    readJson("products.json"),
    readJson("steps.json"),
    readJson("initialBundle.json"),
    readJson("bundleSettings.json"),
  ]);

  return {
    version: 1,
    products,
    steps,
    initialBundle,
    settings,
  };
}
