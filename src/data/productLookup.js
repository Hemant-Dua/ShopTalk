import fs from "fs";
import path from "path";
import csv from "csv-parser";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PRODUCT_LOOKUP = new Map();

function normalize(text) {
  return text
    .toLowerCase()
    .replace(/^(a|an|the)\s+/i, "")
    .replace(/s$/, "")
    .trim();
}

export async function loadProductLookup() {
  return new Promise((resolve, reject) => {
    fs.createReadStream(path.join(__dirname, "grocery_data_cleaned.csv"))
      .pipe(csv())
      .on("data", (row) => {
        if (!row.Product_Name) return;

        const canonical = normalize(row.Product_Name);
        PRODUCT_LOOKUP.set(canonical, row.Product_Name.toLowerCase());
      })
      .on("end", () => {
        console.log(`Loaded ${PRODUCT_LOOKUP.size} products into lookup`);
        resolve();
      })
      .on("error", reject);
  });
}

export function resolveProduct(rawItem) {
  if (!rawItem) return null;

  const key = normalize(rawItem);
  return PRODUCT_LOOKUP.get(key) || null;
}

export function getProducts() {
  return Array.from(new Set(PRODUCT_LOOKUP.values()));
}