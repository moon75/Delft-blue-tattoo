import { siteSettings } from "./siteSettings";
import { aboutSection } from "./aboutSection";
import { aftercarePage } from "./aftercarePage";
import { faqPage } from "./faqPage";
import { termsPage } from "./termsPage";
import { bookPage } from "./bookPage";
import { portfolioImage } from "./portfolioImage";
import { flashDesign } from "./flashDesign";
import { studioSection } from "./studioSection";
import { siteText, localizedString, localizedText } from "./siteText";

export const schema = {
  types: [siteText, localizedString, localizedText, siteSettings, aboutSection, aftercarePage, faqPage, termsPage, bookPage, portfolioImage, flashDesign, studioSection],
};
