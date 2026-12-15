// Which dictionary texts appear in the Studio's "Website text" document.
// Shared by the Studio schema and scripts/seed-sanity.mjs, so keep it free of imports.

// Texts edited elsewhere in the Studio, or not shown on the site
const excluded = [
  /^(tagline|heroTagline)$/, // Site settings
  /^about\./, // About page
  /^studio\./, // About the studio (home page)
  /^faq\.[qa]\d+$/, // FAQ
  /^terms\.(intro|pol\d+(Text)?|dep\d+|dont\d+(Text)?)$/, // Terms & conditions
  /^book\.(step\dHeading|step1Intro|step2Text|step3Intro|step4Text|step5Text)$/, // How to book
  /^(specializations|healedTattoos|locale)\./, // sections not on the site
  /^cta\.bookNow$/,
  /^menu\.open$/,
  /^flash\.(designAlt|previous|next)$/,
  /^footer\.mapAriaLabel$/,
];

export const isSiteTextKey = (key: string) => !excluded.some((re) => re.test(key));
