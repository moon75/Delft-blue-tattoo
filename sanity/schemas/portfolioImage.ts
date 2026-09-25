import { defineField, defineType } from "sanity";

export const portfolioImage = defineType({
  name: "portfolioImage",
  title: "Portfolio photo",
  type: "document",
  fields: [
    defineField({
      name: "image",
      title: "Image",
      type: "image",
      options: { hotspot: true },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "alt",
      title: "Alt Text",
      type: "string",
      description: "Short description of the tattoo",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "categories",
      title: "Categories",
      type: "array",
      of: [{ type: "string" }],
      options: {
        list: [
          { title: "Delft Blue tattoos", value: "delftBlue" },
          { title: "Delft Blue realism", value: "delftBlueRealism" },
          { title: "Healed tattoos", value: "healed" },
          { title: "Painting Delft Blue", value: "painting" },
        ],
        layout: "grid",
      },
      validation: (Rule) => Rule.required().min(1),
    }),
    defineField({
      name: "featured",
      title: "Show on home page",
      description: "The home page shows one photo per category: the first one ticked here, or else the category’s first photo.",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "order",
      title: "Display Order",
      type: "number",
      description: "Lower number = shown first",
      initialValue: 99,
    }),
  ],
  orderings: [{ title: "Display order", name: "orderAsc", by: [{ field: "order", direction: "asc" }] }],
  preview: {
    select: { title: "alt", media: "image", categories: "categories", featured: "featured" },
    prepare: ({ title, media, categories, featured }) => ({
      title,
      media,
      subtitle: [(categories || []).join(", "), featured ? "★ home page" : ""].filter(Boolean).join(" · "),
    }),
  },
});
