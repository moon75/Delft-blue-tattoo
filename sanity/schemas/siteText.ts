import { defineField, defineType, type FieldDefinition } from "sanity";
import { dictionary } from "../../lib/dictionary";
import { isSiteTextKey } from "../../lib/siteTextKeys";

// Every text on the site that comes from lib/dictionary.ts, in the same shape, so the
// site can look an edited text up by its key. Empty fields fall back to the built-in text.

const sectionTitles: Record<string, string> = {
  home: "Home page",
  nav: "Menu links",
  menu: "Mobile menu",
  cta: "Buttons",
  painting: "About page – Painting Delft Blue",
  portfolio: "Portfolio",
  flash: "Flash page",
  book: "How to book page",
  faq: "FAQ page",
  terms: "Terms & conditions page",
  aftercare: "Aftercare page",
  contact: "Contact page",
  footer: "Footer (bottom of every page)",
};
const sectionOrder = Object.keys(sectionTitles);

const humanize = (key: string) => {
  const words = key
    .replace(/^p(\d+)$/, "paragraph $1")
    .replace(/([a-z])([A-Z0-9])/g, "$1 $2")
    .replace(/(\d)([A-Za-z])/g, "$1 $2")
    .toLowerCase();
  return words.charAt(0).toUpperCase() + words.slice(1);
};

function leafField(name: string, english: string): FieldDefinition {
  const long = english.length > 60 || english.includes("\n");
  const slots = english.match(/\{\w+\}/g);
  return defineField({
    name,
    title: humanize(name),
    type: long ? "localizedText" : "localizedString",
    description: slots ? `Keep ${slots.join(" and ")} in the text: it is filled in automatically.` : undefined,
  });
}

function fieldsFor(source: Record<string, unknown>, path: string[]): FieldDefinition[] {
  return Object.entries(source).flatMap(([key, value]) => {
    const fullKey = [...path, key].join(".");
    if (!isSiteTextKey(fullKey)) return [];
    if (typeof value === "string") return [leafField(key, value)];
    const fields = fieldsFor(value as Record<string, unknown>, [...path, key]);
    if (!fields.length) return [];
    return [
      defineField({
        name: key,
        title: path.length ? humanize(key) : sectionTitles[key] ?? humanize(key),
        type: "object",
        options: { collapsible: true, collapsed: true },
        fields,
      }),
    ];
  });
}

const sections = fieldsFor(dictionary.en, []).sort(
  (a, b) => (sectionOrder.indexOf(a.name) + 1 || 99) - (sectionOrder.indexOf(b.name) + 1 || 99),
);

export const localizedString = defineType({
  name: "localizedString",
  title: "Text",
  type: "object",
  options: { columns: 2 },
  fields: [
    defineField({ name: "en", title: "English", type: "string" }),
    defineField({ name: "nl", title: "Dutch", type: "string" }),
  ],
});

export const localizedText = defineType({
  name: "localizedText",
  title: "Text",
  type: "object",
  fields: [
    defineField({ name: "en", title: "English", type: "text", rows: 4 }),
    defineField({ name: "nl", title: "Dutch", type: "text", rows: 4 }),
  ],
});

export const siteText = defineType({
  name: "siteText",
  title: "Website text",
  type: "document",
  description: "Headings, buttons and other texts across the site, grouped by page.",
  fields: sections,
  preview: { prepare: () => ({ title: "Website text" }) },
});
