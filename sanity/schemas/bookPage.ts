import { defineField, defineType } from "sanity";

export const bookPage = defineType({
  name: "bookPage",
  title: "How to Book Page",
  type: "document",
  fields: [
    defineField({
      name: "steps",
      title: "Booking Steps",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            defineField({ name: "heading_en", title: "Heading (English)", type: "string" }),
            defineField({ name: "heading_nl", title: "Heading (Dutch)", type: "string" }),
            defineField({ name: "text_en", title: "Text (English)", type: "text", rows: 4 }),
            defineField({ name: "text_nl", title: "Text (Dutch)", type: "text", rows: 4 }),
          ],
          preview: { select: { title: "heading_en" } },
        },
      ],
    }),
    defineField({
      name: "goodReferences",
      title: "Good reference photos",
      type: "array",
      description: "Examples of clear, specific references (step 2).",
      options: { layout: "grid" },
      of: [{ type: "image", options: { hotspot: true } }],
    }),
    defineField({
      name: "broadReferences",
      title: "Too broad reference photos",
      type: "array",
      description: "Examples of references that are too mixed (step 2).",
      options: { layout: "grid" },
      of: [{ type: "image", options: { hotspot: true } }],
    }),
    defineField({
      name: "wrongPlacementPhotos",
      title: "Placement photos – not like this",
      type: "array",
      description: "Examples of unclear placement photos (step 3).",
      options: { layout: "grid" },
      of: [{ type: "image", options: { hotspot: true } }],
    }),
    defineField({
      name: "rightPlacementPhotos",
      title: "Placement photos – like this",
      type: "array",
      description: "Examples of good placement photos (step 3).",
      options: { layout: "grid" },
      of: [{ type: "image", options: { hotspot: true } }],
    }),
  ],
  preview: { select: { title: "bookPage" }, prepare: () => ({ title: "How to Book" }) },
});
