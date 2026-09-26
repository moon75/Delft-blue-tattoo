import { defineField, defineType } from "sanity";

export const aftercarePage = defineType({
  name: "aftercarePage",
  title: "Aftercare Page",
  type: "document",
  fields: [
    defineField({
      name: "heroImage",
      title: "Banner photo",
      type: "image",
      options: { hotspot: true },
      description: "Wide photo at the top of the page.",
    }),
    defineField({
      name: "prepareImage",
      title: "How to prepare – photo",
      type: "image",
      options: { hotspot: true },
      description: "Photo beside the preparation steps.",
    }),
    defineField({
      name: "soapImage",
      title: "Aftercare – soap photo",
      type: "image",
      options: { hotspot: true },
      description: "Photo beside the aftercare steps.",
    }),
    defineField({
      name: "infoImage",
      title: "Important information – photo",
      type: "image",
      options: { hotspot: true },
      description: "Photo beside the important information.",
    }),
    defineField({
      name: "prepareSteps",
      title: "How to Prepare — Steps",
      type: "array",
      of: [{ type: "string" }],
      description: "Each item is one step shown on the prepare list",
    }),
    defineField({
      name: "aftercareSteps",
      title: "Aftercare Steps",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "avoidItems",
      title: "Avoid For 6 Weeks — Items",
      type: "array",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "importantInfo",
      title: "Important Information — Points",
      type: "array",
      of: [{ type: "text" }],
      description: "Each item is one bullet point in the Important Information section",
    }),
    defineField({
      name: "clientDeclaration",
      title: "Client Declaration — Points",
      type: "array",
      of: [{ type: "text" }],
      description: "Each item is one bullet point in the Client Declaration section",
    }),
    defineField({
      name: "schedule",
      title: "Day session schedule",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            defineField({ name: "time", title: "Time", type: "string" }),
            defineField({ name: "note", title: "What happens", type: "string" }),
          ],
          preview: { select: { title: "time", subtitle: "note" } },
        },
      ],
    }),
  ],
  preview: { select: { title: "aftercarePage" }, prepare: () => ({ title: "Aftercare Page" }) },
});
