// Builds an NDJSON import of the site's current content (texts from lib/dictionary.ts,
// photos from src/assets) so the Sanity Studio starts filled in, not empty.
//
//   node scripts/seed-sanity.mjs > /tmp/seed.ndjson
//   npx sanity dataset import /tmp/seed.ndjson production --missing
//
// --missing only creates documents that don't exist yet, so re-running never
// overwrites edits made in the Studio. To add fields that are new since the first
// import to existing documents, use scripts/sanity-fill-missing.mjs.
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const ts = require("typescript");
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const read = (p) => fs.readFileSync(path.join(root, p), "utf8");

function loadTs(p) {
  const { outputText } = ts.transpileModule(read(p), { compilerOptions: { module: ts.ModuleKind.CommonJS } });
  const module = { exports: {} };
  new Function("module", "exports", "require", outputText)(module, module.exports, require);
  return module.exports;
}

const { dictionary } = loadTs("lib/dictionary.ts");
const { isSiteTextKey } = loadTs("lib/siteTextKeys.ts");
const { en, nl } = dictionary;
const both = (get, name) => ({ [`${name}_en`]: get(en), [`${name}_nl`]: get(nl) });
const imageAt = (file, extra = {}) => ({
  _type: "image",
  _sanityAsset: `image@file://${path.join(root, file)}`,
  ...extra,
});
const image = (file, extra = {}) => imageAt(path.join("src/assets/photos", file), extra);
// The photo a page imports under `name`, e.g. `import heroImg from "@/src/assets/..."`
const imported = (source, name, extra = {}) =>
  imageAt(source.match(new RegExp(`import ${name}\\s+from "@/([^"]+)"`))[1], extra);
let key = 0;
const k = () => `k${(key++).toString(36)}`;
const docs = [];

// Portfolio: same photos, order and home-page picks as lib/portfolioPhotos.ts.
const photoSrc = read("lib/portfolioPhotos.ts");
const importPaths = Object.fromEntries(
  [...photoSrc.matchAll(/import (\w+) from "@\/src\/assets\/photos\/([^"]+)";/g)].map((m) => [m[1], m[2]]),
);
const featured = [...photoSrc.matchAll(/^  "([\w-]+)",$/gm)].map((m) => m[1]);
[...photoSrc.matchAll(/\{ id: "([\w-]+)", src: (\w+), alt: "([^"]+)", categories: \["(\w+)"\] \}/g)].forEach(
  ([, id, src, alt, cat], i) =>
    docs.push({
      _id: `portfolio-${id}`,
      _type: "portfolioImage",
      image: image(importPaths[src]),
      alt,
      categories: [cat],
      featured: featured.includes(id),
      order: featured.includes(id) ? featured.indexOf(id) : 10 + i,
    }),
);

// About page: texts, the two photos and the painting gallery used in AboutSection.
const about = read("components/AboutSection.tsx");
const aboutImport = (name) => about.match(new RegExp(`import ${name} from "@/src/assets/photos/([^"]+)"`))[1];
const gallery = [...about.matchAll(/\{ img: (\w+), alt: "([^"]+)" \}/g)].map(([, name, alt]) =>
  image(aboutImport(name), { _key: k(), alt }),
);
docs.push({
  _id: "aboutSection",
  _type: "aboutSection",
  ...both((d) => d.about.heading, "heading"),
  ...Object.assign({}, ...["p1", "p2", "p3", "p4"].map((p) => both((d) => d.about[p], p))),
  image1: image(aboutImport("artistPortrait")),
  image2: image(aboutImport("artistAtWork")),
  paintingGallery: gallery,
});

docs.push({
  _id: "siteSettings",
  _type: "siteSettings",
  ...both((d) => d.tagline, "tagline"),
  ...both((d) => d.heroTagline, "heroTagline"),
  heroImage: image("home/delft-blue-tattoo-delft-homepage-01.jpg"),
});

const book = read("app/(site)/information/book/page.tsx");
const importedList = (source, listName) =>
  source
    .match(new RegExp(`const ${listName} = \\[([^\\]]+)\\]`))[1]
    .split(",")
    .map((name) => imported(source, name.trim(), { _key: k() }));
docs.push({
  _id: "bookPage",
  _type: "bookPage",
  goodReferences: importedList(book, "goodRefs"),
  broadReferences: importedList(book, "moreRefs"),
  wrongPlacementPhotos: importedList(book, "wrongPhotos"),
  rightPlacementPhotos: importedList(book, "rightPhotos"),
  steps: [1, 2, 3, 4, 5].map((n) => ({
    _key: k(),
    _type: "object",
    ...both((d) => d.book[`step${n}Heading`] ?? (n === 3 ? d.book.photosLabel : ""), "heading"),
    ...both((d) => d.book[`step${n}Text`] ?? d.book[`step${n}Intro`] ?? "", "text"),
  })),
});

docs.push({
  _id: "faqPage",
  _type: "faqPage",
  image: imported(read("app/(site)/information/faq/page.tsx"), "tattoocolours"),
  faqs: [1, 2, 3, 4, 5, 6, 7].map((n) => ({
    _key: k(),
    _type: "object",
    ...both((d) => d.faq[`q${n}`], "question"),
    ...both((d) => d.faq[`a${n}`], "answer"),
    category: n <= 5 ? "Booking" : "General",
  })),
});

const range = (n) => Array.from({ length: n }, (_, i) => i + 1);
const terms = read("app/(site)/information/terms/page.tsx");
docs.push({
  _id: "termsPage",
  _type: "termsPage",
  image1: imported(terms, "botanicalImg"),
  image2: imported(terms, "cherryImg"),
  image3: imported(terms, "birdImg"),
  ...both((d) => d.terms.intro, "intro"),
  policies: range(7).map((n) => ({
    _key: k(),
    _type: "object",
    ...both((d) => d.terms[`pol${n}`], "heading"),
    ...both((d) => d.terms[`pol${n}Text`], "text"),
  })),
  depositRules: range(5).map((n) => ({ _key: k(), _type: "object", ...both((d) => d.terms[`dep${n}`], "rule") })),
  doNotItems: range(5).map((n) => ({
    _key: k(),
    _type: "object",
    ...both((d) => d.terms[`dont${n}`], "heading"),
    ...both((d) => d.terms[`dont${n}Text`], "text"),
  })),
});

// Aftercare defaults live in the page itself (English only).
const aftercare = read("app/(site)/information/aftercare/page.tsx");
const constArray = (name) =>
  new Function(`return ${aftercare.match(new RegExp(`const ${name} = (\\[[\\s\\S]*?\\]);`))[1]}`)();
docs.push({
  _id: "aftercarePage",
  _type: "aftercarePage",
  prepareSteps: constArray("defaultPrepareSteps"),
  aftercareSteps: constArray("defaultAftercareSteps"),
  avoidItems: constArray("defaultAvoidItems"),
  importantInfo: constArray("defaultImportantInfo"),
  clientDeclaration: constArray("defaultClientDeclaration"),
  schedule: constArray("defaultSchedule").map((item) => ({ _key: k(), _type: "object", ...item })),
  heroImage: imported(aftercare, "heroImg"),
  prepareImage: imported(aftercare, "waterImg"),
  soapImage: imported(aftercare, "unicuraImg"),
  infoImage: imported(aftercare, "aftercareImg"),
});

// Website text: every dictionary text the Studio's "Website text" document shows, as { en, nl }.
function siteTextFields(enPart, nlPart, prefix) {
  const out = {};
  for (const [key, value] of Object.entries(enPart)) {
    const fullKey = prefix ? `${prefix}.${key}` : key;
    if (!isSiteTextKey(fullKey)) continue;
    if (typeof value === "string") {
      out[key] = { _type: value.length > 60 || value.includes("\n") ? "localizedText" : "localizedString", en: value, nl: nlPart[key] };
    } else {
      const nested = siteTextFields(value, nlPart[key], fullKey);
      if (Object.keys(nested).length) out[key] = nested;
    }
  }
  return out;
}
docs.push({ _id: "siteText", _type: "siteText", ...siteTextFields(en, nl, "") });

// Flash designs, in the same order as lib/flashPhotos.ts
const flashSrc = read("lib/flashPhotos.ts");
[...flashSrc.matchAll(/import \w+ from "@\/src\/assets\/photos\/(flash\/[^"]+)";/g)].forEach(([, file], i) =>
  docs.push({
    _id: `flash-${String(i + 1).padStart(2, "0")}`,
    _type: "flashDesign",
    image: image(file),
    title: `${en.flash.designAlt} ${i + 1}`,
    order: i + 1,
  }),
);

const missing = docs.flatMap((d) => Object.entries(d)).filter(([, v]) => v === undefined);
if (missing.length) throw new Error(`Missing values: ${missing.map(([f]) => f).join(", ")}`);
process.stdout.write(docs.map((d) => JSON.stringify(d)).join("\n") + "\n");
