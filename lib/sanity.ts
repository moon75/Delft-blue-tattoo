import { createClient } from "@sanity/client";

export const isSanityConfigured = Boolean(process.env.NEXT_PUBLIC_SANITY_PROJECT_ID);

export const sanityClient = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "placeholder",
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
  apiVersion: process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2024-01-01",
  useCdn: false,
});

// Until a Sanity project is set up, skip requests entirely so components
// keep their built-in fallback content instead of hitting a dead endpoint.
if (!isSanityConfigured) {
  sanityClient.fetch = (() => new Promise(() => {})) as typeof sanityClient.fetch;
}
