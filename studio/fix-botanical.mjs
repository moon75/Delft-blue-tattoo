import { createClient } from "@sanity/client";

const client = createClient({
  projectId: "wkwwiwo5",
  dataset: "production",
  apiVersion: "2024-01-01",
  token: process.env.SANITY_TOKEN,
  useCdn: false,
});

async function fixDuplicateBotanical() {
  // Fetch all featured portfolio images ordered by order field
  const items = await client.fetch(
    `*[_type == "portfolioImage" && featured == true] | order(order asc) { _id, alt, categories, order }`
  );

  console.log("Featured items:");
  items.forEach((item, i) =>
    console.log(`  ${i + 1}. [${item.categories?.join(", ")}] ${item.alt} (order: ${item.order})`)
  );

  // Find all botanical items
  const botanicals = items.filter((item) => item.categories?.includes("botanical"));
  console.log(`\nFound ${botanicals.length} botanical item(s)`);

  if (botanicals.length <= 1) {
    console.log("No duplicate botanical items found — nothing to fix.");
    return;
  }

  // Change the LAST botanical item to "healed"
  const last = botanicals[botanicals.length - 1];
  console.log(`\nChanging last botanical to healed: "${last.alt}" (${last._id})`);

  await client.patch(last._id).set({ categories: ["healed"] }).commit();
  console.log("Done! Category updated to healed.");
}

fixDuplicateBotanical().catch(console.error);
