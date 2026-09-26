// Adds content that is new since the first Studio import (see seed-sanity.mjs) to the
// live dataset: whole documents that don't exist yet, and the fields listed below on
// documents that do. Fields that already have a value are never touched, so edits
// made in the Studio stay as they are.
//
//   npx sanity exec scripts/sanity-fill-missing.mjs --with-user-token
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import cli from "sanity/cli";

// Fields added to existing documents after the first import
const newFields = {
  aftercarePage: ["heroImage", "prepareImage", "soapImage", "infoImage", "schedule"],
  bookPage: ["goodReferences", "broadReferences", "wrongPlacementPhotos", "rightPlacementPhotos"],
  faqPage: ["image"],
  termsPage: ["image1", "image2", "image3"],
};

const client = cli.getCliClient({ apiVersion: "2024-01-01" });
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const docs = execFileSync("node", [path.join(root, "scripts/seed-sanity.mjs")], { encoding: "utf8", maxBuffer: 1 << 26 })
  .trim()
  .split("\n")
  .map((line) => JSON.parse(line));

// Uploads the local files that seed-sanity.mjs refers to and swaps in asset references
const uploaded = new Map();
async function withAssets(value) {
  if (Array.isArray(value)) return Promise.all(value.map(withAssets));
  if (!value || typeof value !== "object") return value;
  if (value._sanityAsset) {
    const file = value._sanityAsset.replace(/^image@file:\/\//, "");
    if (!uploaded.has(file)) {
      const asset = await client.assets.upload("image", fs.createReadStream(file), { filename: path.basename(file) });
      uploaded.set(file, asset._id);
    }
    const { _sanityAsset, ...rest } = value;
    return { ...rest, asset: { _type: "reference", _ref: uploaded.get(file) } };
  }
  return Object.fromEntries(await Promise.all(Object.entries(value).map(async ([k, v]) => [k, await withAssets(v)])));
}

const existing = new Map(
  (await client.fetch(`*[_id in $ids]`, { ids: docs.map((d) => d._id) })).map((d) => [d._id, d]),
);

let created = 0;
let filled = 0;
for (const doc of docs) {
  const current = existing.get(doc._id);
  if (!current) {
    await client.createIfNotExists(await withAssets(doc));
    created++;
    continue;
  }
  const missing = (newFields[doc._type] ?? []).filter((f) => current[f] === undefined && doc[f] !== undefined);
  if (!missing.length) continue;
  const values = await withAssets(Object.fromEntries(missing.map((f) => [f, doc[f]])));
  await client.patch(doc._id).setIfMissing(values).commit();
  console.log(`${doc._id}: added ${missing.join(", ")}`);
  filled++;
}
console.log(`Created ${created} documents, added fields to ${filled}, uploaded ${uploaded.size} photos.`);
