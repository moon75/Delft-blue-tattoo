import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { schema } from "./sanity/schemas";

export default defineConfig({
  name: "delft-blue-tattoo",
  title: "Delft Blue Tattoo Studio",
  projectId: "your-project-id",
  dataset: "production",
  plugins: [
    structureTool(),
    visionTool({ defaultApiVersion: "2024-01-01" }),
  ],
  schema,
});
