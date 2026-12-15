import { defineField, defineType } from "sanity";

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Site settings",
  type: "document",
  fields: [
    defineField({ name: "tagline_en", title: "Top strip tagline (English)", type: "string", description: "Small text above the menu on every page." }),
    defineField({ name: "tagline_nl", title: "Top strip tagline (Dutch)", type: "string" }),
    defineField({ name: "heroTagline_en", title: "Home page tagline (English)", type: "string", description: "Shown under the big title on the home page." }),
    defineField({ name: "heroTagline_nl", title: "Home page tagline (Dutch)", type: "string" }),
    defineField({ name: "email", title: "Email", type: "string" }),
    defineField({ name: "phone", title: "Phone", type: "string" }),
    defineField({ name: "whatsappUrl", title: "WhatsApp URL", type: "url" }),
    defineField({ name: "instagram", title: "Instagram URL", type: "url" }),
    defineField({ name: "tiktok", title: "TikTok URL", type: "url" }),
    defineField({ name: "facebook", title: "Facebook URL", type: "url" }),
    defineField({
      name: "logo",
      title: "Logo",
      type: "image",
      description: "Shown at the top of every page. A square PNG with a transparent background works best.",
    }),
    defineField({
      name: "heroImage",
      title: "Hero Image (Homepage banner)",
      type: "image",
      options: { hotspot: true },
      description: "The large banner photo on the homepage. Landscape orientation works best.",
    }),
    defineField({ name: "studio", title: "Studio Name", type: "string" }),
    defineField({ name: "addressLine1", title: "Address Line 1", type: "string" }),
    defineField({ name: "addressLine2", title: "Address Line 2", type: "string" }),
    defineField({ name: "addressLine3", title: "Postcode", type: "string" }),
  ],
  preview: { select: { title: "studio" } },
});
