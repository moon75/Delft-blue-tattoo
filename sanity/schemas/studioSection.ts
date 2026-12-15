import { defineArrayMember, defineField, defineType } from "sanity";

export const studioSection = defineType({
  name: "studioSection",
  title: "About the studio (home page)",
  type: "document",
  description: "The studio section on the home page, with the artists who work there.",
  fieldsets: [{ name: "studio", title: "The studio", options: { collapsible: false } }],
  fields: [
    defineField({
      name: "show",
      title: "Show this section on the home page",
      type: "boolean",
      initialValue: true,
    }),
    defineField({ name: "heading_en", title: "Title (English)", type: "string", fieldset: "studio", placeholder: "About the studio" }),
    defineField({ name: "heading_nl", title: "Title (Dutch)", type: "string", fieldset: "studio", placeholder: "Over de studio" }),
    defineField({
      name: "image",
      title: "Photo of the studio",
      type: "image",
      options: { hotspot: true },
      fieldset: "studio",
      fields: [defineField({ name: "alt", title: "Short description of the photo", type: "string" })],
    }),
    defineField({
      name: "text_en",
      title: "Description (English)",
      type: "text",
      rows: 6,
      fieldset: "studio",
      description: "Leave an empty line between paragraphs.",
    }),
    defineField({ name: "text_nl", title: "Description (Dutch)", type: "text", rows: 6, fieldset: "studio" }),
    defineField({
      name: "artistsHeading_en",
      title: "Artists title (English)",
      type: "string",
      placeholder: "Artists at the studio",
    }),
    defineField({ name: "artistsHeading_nl", title: "Artists title (Dutch)", type: "string", placeholder: "Artiesten in de studio" }),
    defineField({
      name: "artists",
      title: "Artists",
      type: "array",
      description: "One card per artist: a photo of their work and a link to their portfolio. Drag to reorder.",
      validation: (rule) => rule.max(6),
      of: [
        defineArrayMember({
          type: "object",
          name: "artist",
          title: "Artist",
          fields: [
            defineField({ name: "name", title: "Name (artist or studio name)", type: "string", validation: (rule) => rule.required() }),
            defineField({
              name: "image",
              title: "Photo of their work",
              type: "image",
              options: { hotspot: true },
              validation: (rule) => rule.required(),
            }),
            defineField({ name: "caption_en", title: "Short line under the name (English)", type: "string", description: "Optional, e.g. their style." }),
            defineField({ name: "caption_nl", title: "Short line under the name (Dutch)", type: "string" }),
            defineField({
              name: "url",
              title: "Portfolio link",
              type: "url",
              description: "Their website or Instagram, e.g. https://www.wildflowertattoo.nl",
            }),
          ],
          preview: { select: { title: "name", subtitle: "url", media: "image" } },
        }),
      ],
    }),
  ],
  preview: { prepare: () => ({ title: "About the studio" }) },
});
