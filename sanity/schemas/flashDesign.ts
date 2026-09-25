import { defineField, defineType } from "sanity";

export const flashDesign = defineType({
  name: "flashDesign",
  title: "Flash design",
  type: "document",
  fields: [
    defineField({
      name: "image",
      title: "Image",
      type: "image",
      options: { hotspot: true },
      description: "Square images work best.",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "title",
      title: "Name",
      type: "string",
      description: "Short description, e.g. \"Tulip vase\". Used for accessibility and search engines.",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "order",
      title: "Display order",
      type: "number",
      description: "Lower number = shown first",
      initialValue: 99,
    }),
  ],
  orderings: [{ title: "Display order", name: "orderAsc", by: [{ field: "order", direction: "asc" }] }],
  preview: { select: { title: "title", media: "image" } },
});
