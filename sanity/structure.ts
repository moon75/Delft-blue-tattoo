import type { StructureResolver } from "sanity/structure";

// Page-level documents exist exactly once, so open them directly instead of as lists.
export const singletons = [
  { type: "siteText", title: "Website text" },
  { type: "siteSettings", title: "Site settings" },
  { type: "studioSection", title: "About the studio (home page)" },
  { type: "aboutSection", title: "About page" },
  { type: "bookPage", title: "How to book" },
  { type: "faqPage", title: "FAQ" },
  { type: "aftercarePage", title: "Aftercare" },
  { type: "termsPage", title: "Terms & conditions" },
];

export const structure: StructureResolver = (S) =>
  S.list()
    .title("Delft Blue Tattoo")
    .items([
      S.documentTypeListItem("portfolioImage").title("Portfolio"),
      S.documentTypeListItem("flashDesign").title("Flash designs"),
      S.divider(),
      ...singletons.map(({ type, title }) =>
        S.listItem().title(title).id(type).child(S.document().schemaType(type).documentId(type).title(title)),
      ),
    ]);
