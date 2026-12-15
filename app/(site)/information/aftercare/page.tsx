"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FadeIn, FadeInStagger, FadeInItem } from "@/components/ui/FadeIn";
import { useSiteSettings } from "@/lib/useSiteSettings";
import { sanityClient } from "@/lib/sanity";
import { cmsImageProps } from "@/lib/sanityImage";
import { useLocale } from "@/lib/i18n";

import heroImg     from "@/src/assets/photos/aftercare/delft-blue-tattoo-aftercare-01.jpg";
import waterImg    from "@/src/assets/images/Water.png";
import unicuraImg  from "@/src/assets/images/Aftercare-unicura.png";
import aftercareImg from "@/src/assets/images/tattooaftercare.JPG";

const ease = [0.22, 1, 0.36, 1] as const;

const defaultPrepareSteps = [
  "Eat a good breakfast and bring lunch, snacks and sugary drinks which you can leave in the break during your appointment. Please however don't drink or eat in the tattoo area.",
  "Buy Bepanthen Beschermende 24h or Bepanthen Baby cream (from Etos or Albert Heijn). You will need to begin using it that evening after the appointment.",
  "Have a good night's rest and don't drink the night before.",
  "Please wear clothes that you don't mind getting ink on, and don't wear tight clothes over the tattoo.",
  "Bring something to distract yourself with — Netflix and headphones are good.",
  "In the winter it can get a bit cold. Please bring your own light blanket to keep you warm, and gloves for your hands if we are tattooing your arm.",
  "Numbing cream can help. I recommend TK15 numbing cream. It needs to be applied an hour before the appointment begins. Let me know if you plan to use it.",
  "Hydrated skin is easier to tattoo, so please keep your fluids up the week before the appointment.",
  "Moisturise 1–2 times a day for the whole week before the appointment date.",
  "Bring snacks and drinks to keep up your sugar levels on the appointment day.",
];

const defaultAftercareSteps = [
  "2 hours after the appointment take off the dressing. If you have second skin on, please take it off after 1–2 days.",
  "Wash your hands with antibacterial soap and then wash your tattoo with the same soap. I suggest Uni Cura.",
  "With a clean towel, dab dry the tattoo and dab on a thin layer of Bepanthen cream.",
  "Repeat the same process 2–3 times a day for the first two weeks.",
];

const defaultAvoidItems = ["Swimming", "Baths", "Direct sun", "Saunas", "Sunbeds", "Don't pick or touch the tattoo", "Avoid exercise (2 days minimum)", "Avoid abrasive clothing", "Avoid dirty clothing"];

const defaultImportantInfo = [
  "Tattooing is a procedure involving puncturing the skin and may involve risks, complications, or healing reactions despite appropriate hygiene, technique, and aftercare.",
  "Healing results vary between individuals and may be affected by skin type, age, medications, body placement, lifestyle, sun exposure, immune response, scar tissue, aftercare, and overall skin condition.",
  "Dry, mature, thin, scarred, dehydrated, sun-damaged, or otherwise compromised skin may affect pigment retention, colour saturation, detail retention, healing consistency, and may increase the risk of pigment migration or blowouts.",
  "Certain body areas, including hands, fingers, feet, joints, ribs, and other high-movement areas, may be more prone to fading, distortion, blowouts, migration, or uneven healing.",
  "Once tattooing has commenced, additions, redesigns, or compositional changes may fall outside the scope of the originally approved tattoo project and may be treated as additional tattoo work.",
];

const defaultClientDeclaration = [
  "I have carefully considered and voluntarily chosen to receive this tattoo.",
  "I have been informed in writing about the possible risks of infection, healing complications, allergic reactions, and other risks associated with tattooing (see information below).",
  "I have received written aftercare instructions for my tattoo.",
  "I am not currently under the influence of alcohol, drugs, medication, or other substances that may impair my judgement or ability to provide informed consent.",
  "I understand that having one or more of the following conditions may increase the risks associated with tattooing, including bleeding, infection, allergic reactions, delayed healing, scarring, or unsatisfactory healed results, and may require additional caution, postponement of the procedure, or medical advice prior to tattooing: Haemophilia or other blood clotting disorders, Chronic skin conditions, Contact allergies or allergic reactions, Diabetes, Immune disorders or autoimmune conditions, Heart or cardiovascular conditions.",
  "I understand that tattooing while using the following medication may increase the risk of complications, poor healing, or infection and may require postponement of the procedure: Antibiotics, Blood thinning medication, Immunosuppressant medication, Accutane / isotretinoin, Chemotherapy or cancer treatment, Other medication affecting healing or immune response. I understand that tattooing during pregnancy is not permitted due to potential health and infection-related risks.",
  "I understand that touch-ups are generally included as part of the tattoo service unless otherwise stated. Due to natural healing variations, a touch-up may sometimes be necessary to achieve the intended healed result.",
  "I understand that I am responsible for carefully reviewing and approving the spelling, design, placement, sizing, and intended meaning of the tattoo before tattooing.",
];

const defaultSchedule = [
  { time: "10:00",        note: "Appointment begins" },
  { time: "10:00–11:00", note: "Discuss tattoo stencilization — stencil is made and placed" },
  { time: "11:00",        note: "Start tattooing" },
  { time: "12:30",        note: "Lunch break. This is flexible — we still take short breaks every hour." },
  { time: "16:00",        note: "Finish tattooing for the day" },
  { time: "16:00–16:30", note: "A photo of the tattoo is made and the tattoo is wrapped up" },
];

// Dutch versions of the lists above, shown when the site is in Dutch and the
// matching Dutch list in the Studio is still empty.
const defaultPrepareStepsNl = [
  "Eet een goed ontbijt en neem lunch, snacks en suikerhoudende drankjes mee die je tijdens de pauze kunt nuttigen. Eet of drink alsjeblieft niet in de tattooruimte.",
  "Koop Bepanthen Beschermende 24h of Bepanthen Baby crème (bij Etos of Albert Heijn). Je begint ermee op de avond na de afspraak.",
  "Zorg voor een goede nachtrust en drink geen alcohol de avond ervoor.",
  "Draag kleding die vies mag worden van inkt en geen strakke kleding over de plek van de tattoo.",
  "Neem iets mee om jezelf af te leiden — Netflix en een koptelefoon werken goed.",
  "In de winter kan het wat koud zijn. Neem gerust een dun dekentje mee om warm te blijven, en handschoenen als we op je arm tatoeëren.",
  "Verdovingscrème kan helpen. Ik raad TK15 verdovingscrème aan. Die moet een uur voor de afspraak worden aangebracht. Laat het me weten als je die wilt gebruiken.",
  "Gehydrateerde huid is makkelijker te tatoeëren, dus drink voldoende in de week voor de afspraak.",
  "Smeer je huid 1–2 keer per dag in, de hele week voor de afspraak.",
  "Neem snacks en drinken mee om je suikerspiegel op peil te houden op de dag van de afspraak.",
];

const defaultAftercareStepsNl = [
  "Haal 2 uur na de afspraak het verband eraf. Heb je second skin, haal die dan na 1–2 dagen weg.",
  "Was je handen met antibacteriële zeep en was daarna je tattoo met dezelfde zeep. Ik raad Uni Cura aan.",
  "Dep de tattoo droog met een schone handdoek en breng een dun laagje Bepanthen crème aan.",
  "Herhaal dit 2–3 keer per dag gedurende de eerste twee weken.",
];

const defaultAvoidItemsNl = ["Zwemmen", "Baden", "Direct zonlicht", "Sauna's", "Zonnebank", "Niet aan de tattoo krabben of zitten", "Niet sporten (minimaal 2 dagen)", "Geen schurende kleding", "Geen vieze kleding"];

const defaultImportantInfoNl = [
  "Tatoeëren is een behandeling waarbij de huid wordt doorgeprikt. Ondanks goede hygiëne, techniek en nazorg kunnen er risico's, complicaties of genezingsreacties optreden.",
  "Het genezingsresultaat verschilt per persoon en kan worden beïnvloed door huidtype, leeftijd, medicijnen, plaatsing, levensstijl, blootstelling aan de zon, immuunreactie, littekenweefsel, nazorg en de algehele conditie van de huid.",
  "Een droge, oudere, dunne, beschadigde, uitgedroogde of door de zon aangetaste huid kan invloed hebben op hoe goed de inkt blijft zitten, de kleurverzadiging, de details en de genezing, en kan de kans op uitlopen van inkt (blowouts) vergroten.",
  "Bepaalde plekken, zoals handen, vingers, voeten, gewrichten, ribben en andere plekken die veel bewegen, zijn gevoeliger voor vervagen, vervormen, uitlopen of ongelijkmatige genezing.",
  "Als het tatoeëren eenmaal begonnen is, kunnen toevoegingen, een nieuw ontwerp of wijzigingen in de compositie buiten het oorspronkelijk afgesproken project vallen en als extra tattoowerk worden gezien.",
];

const defaultClientDeclarationNl = [
  "Ik heb goed nagedacht over deze tattoo en heb er vrijwillig voor gekozen.",
  "Ik ben schriftelijk geïnformeerd over de mogelijke risico's op infectie, genezingscomplicaties, allergische reacties en andere risico's van tatoeëren (zie de informatie hieronder).",
  "Ik heb schriftelijke nazorginstructies voor mijn tattoo ontvangen.",
  "Ik ben op dit moment niet onder invloed van alcohol, drugs, medicijnen of andere middelen die mijn oordeel of mijn vermogen om toestemming te geven kunnen beïnvloeden.",
  "Ik begrijp dat een of meer van de volgende aandoeningen de risico's van tatoeëren kunnen vergroten, zoals bloedingen, infecties, allergische reacties, vertraagde genezing, littekens of een onbevredigend genezen resultaat, en dat extra voorzichtigheid, uitstel van de behandeling of medisch advies vooraf nodig kan zijn: hemofilie of andere bloedstollingsstoornissen, chronische huidaandoeningen, contactallergieën of allergische reacties, diabetes, immuunziekten of auto-immuunziekten, hart- of vaatziekten.",
  "Ik begrijp dat tatoeëren tijdens het gebruik van de volgende medicijnen de kans op complicaties, slechte genezing of infectie kan vergroten en uitstel van de behandeling nodig kan maken: antibiotica, bloedverdunners, immunosuppressiva, Accutane / isotretinoïne, chemotherapie of kankerbehandeling, andere medicijnen die de genezing of het immuunsysteem beïnvloeden. Ik begrijp dat tatoeëren tijdens de zwangerschap niet is toegestaan vanwege mogelijke gezondheids- en infectierisico's.",
  "Ik begrijp dat touch-ups in principe bij de tattoo inbegrepen zijn, tenzij anders vermeld. Door natuurlijke verschillen in genezing kan een touch-up soms nodig zijn om het beoogde genezen resultaat te bereiken.",
  "Ik begrijp dat ik zelf verantwoordelijk ben voor het zorgvuldig controleren en goedkeuren van de spelling, het ontwerp, de plaatsing, de grootte en de bedoelde betekenis van de tattoo voordat er getatoeëerd wordt.",
];

const defaultScheduleNotesNl = [
  "Begin van de afspraak",
  "We bespreken de stencil — de stencil wordt gemaakt en geplaatst",
  "Start met tatoeëren",
  "Lunchpauze. Dit is flexibel — we nemen elk uur ook korte pauzes.",
  "Einde van het tatoeëren voor vandaag",
  "Er wordt een foto van de tattoo gemaakt en de tattoo wordt ingepakt",
];

export default function AftercarePage() {
  const settings = useSiteSettings();
  const { t, locale } = useLocale();
  const [cms, setCms] = useState<any>(null);

  useEffect(() => {
    sanityClient.fetch(`*[_type == "aftercarePage"][0]`).then(setCms).catch(() => {});
  }, []);

  const nl = locale === "nl";
  // A list from the Studio when it has items, otherwise the built-in list, in the visitor's language.
  const list = (name: string, en: string[], dutch: string[]): string[] => {
    const edited = cms?.[nl ? `${name}_nl` : name];
    return edited?.length ? edited : nl ? dutch : en;
  };
  const prepareSteps      = list("prepareSteps", defaultPrepareSteps, defaultPrepareStepsNl);
  const aftercareSteps    = list("aftercareSteps", defaultAftercareSteps, defaultAftercareStepsNl);
  const avoidItems        = list("avoidItems", defaultAvoidItems, defaultAvoidItemsNl);
  const importantInfo     = list("importantInfo", defaultImportantInfo, defaultImportantInfoNl);
  const clientDeclaration = list("clientDeclaration", defaultClientDeclaration, defaultClientDeclarationNl);
  const schedule: { time: string; note: string }[] = cms?.schedule?.length
    ? cms.schedule.map((item: any) => ({ time: item.time, note: (nl && item.note_nl) || item.note }))
    : defaultSchedule.map((item, i) => ({ time: item.time, note: nl ? defaultScheduleNotesNl[i] : item.note }));

  return (
    <>
      {/* ── Hero ── */}
      <section className="relative h-[340px] md:h-[420px] overflow-hidden">
        <Image
          {...cmsImageProps(cms?.heroImage, heroImg, 1920, true)}
          alt="Lydia tattooing a client in the studio"
          fill
          priority
          className="object-cover object-[center_68%]"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-ink/45" />
        <div className="relative z-10 flex h-full items-end pb-10 md:pb-14 px-6 max-w-6xl mx-auto">
          <motion.h1
            className="text-white leading-[1] tracking-wide"
            style={{
              fontFamily: "var(--font-androgy), serif",
              fontWeight: "normal",
              fontSize: "clamp(2.8rem, 7vw, 5.5rem)",
              textShadow: "0 2px 28px rgba(0,0,0,0.3)",
            }}
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease }}
          >
            {t("aftercare.title")}
          </motion.h1>
        </div>
      </section>

      {/* ── How to Prepare ── */}
      <section className="bg-bone py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-6">

          <FadeIn className="mb-12">
            <h2
              className="text-sage leading-[1.05]"
              style={{ fontFamily: "var(--font-androgy), serif", fontWeight: "normal", fontSize: "clamp(2.4rem, 5vw, 4rem)" }}
            >
              {t("aftercare.prepareHeading")}
            </h2>
            <div className="mt-3 h-px w-20 bg-sage/30" />
            <p className="mt-4 text-ink/90 text-[13px] italic">{t("aftercare.lastUpdated")}</p>
          </FadeIn>

          <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-12 lg:gap-16 items-start">

            {/* Steps */}
            <FadeInStagger className="flex flex-col gap-6" stagger={0.07}>
              {prepareSteps.map((step: string, i: number) => (
                <FadeInItem key={i}>
                  <div className="flex gap-5 items-start">
                    <span
                      className="shrink-0 text-sage/50 leading-none mt-0.5"
                      style={{ fontFamily: "var(--font-androgy), serif", fontSize: "1.5rem", minWidth: "2rem" }}
                    >
                      {i + 1}.
                    </span>
                    <p className="text-ink/90 leading-relaxed text-[15px]">{step}</p>
                  </div>
                </FadeInItem>
              ))}
            </FadeInStagger>

            {/* Image */}
            <FadeIn delay={0.2} className="hidden lg:block sticky top-28">
              <div className="overflow-hidden rounded-xl shadow-soft">
                <Image
                  {...cmsImageProps(cms?.prepareImage, waterImg, 640)}
                  alt="Keeping hydrated before your tattoo appointment"
                  className="w-full h-auto object-cover"
                  sizes="320px"
                />
              </div>
              <p className="mt-4 text-ink/90 text-[12px] italic text-center leading-snug">
                {t("aftercare.prepareCaption")}
              </p>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ── After Care ── */}
      <section className="bg-white py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-6">

          <FadeIn className="text-center mb-12">
            <h2
              className="text-sage leading-none"
              style={{ fontFamily: "var(--font-androgy), serif", fontWeight: "normal", fontSize: "clamp(2.4rem, 5vw, 4rem)" }}
            >
              {t("aftercare.aftercareHeading")}
            </h2>
            <div className="mt-4 mx-auto h-px w-20 bg-sage/30" />
            <p className="mt-5 text-ink/90 text-[15px] max-w-xl mx-auto leading-relaxed">
              {t("aftercare.aftercareIntro")}
            </p>
          </FadeIn>

          <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-12 lg:gap-16 items-start">

            <FadeInStagger className="flex flex-col gap-7" stagger={0.1}>
              {aftercareSteps.map((step: string, i: number) => (
                <FadeInItem key={i}>
                  <div className="flex gap-5 items-start">
                    <span
                      className="shrink-0 text-sage leading-none mt-0.5"
                      style={{ fontFamily: "var(--font-androgy), serif", fontSize: "1.6rem", minWidth: "2rem" }}
                    >
                      {i + 1}.
                    </span>
                    <p className="text-ink/90 leading-relaxed text-[15px]">{step}</p>
                  </div>
                </FadeInItem>
              ))}
            </FadeInStagger>

            <FadeIn delay={0.2} className="hidden lg:block sticky top-28">
              <div className="overflow-hidden rounded-xl shadow-soft bg-bone p-6 flex items-center justify-center">
                <Image
                  {...cmsImageProps(cms?.soapImage, unicuraImg, 560)}
                  alt="Uni Cura antibacterial soap — recommended for tattoo aftercare"
                  className="w-full h-auto object-contain max-h-56"
                  sizes="280px"
                />
              </div>
              <p className="mt-3 text-ink/90 text-[12px] italic text-center">
                {t("aftercare.soapCaption")}
              </p>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ── Important Information ── */}
      <section className="bg-bone py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-6">

          <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-12 lg:gap-16 items-start">

            {/* Left: heading + photo */}
            <FadeIn>
              <h2
                className="text-sage leading-[1.05] mb-6"
                style={{ fontFamily: "var(--font-androgy), serif", fontWeight: "normal", fontSize: "clamp(2rem, 4vw, 3rem)" }}
              >
                {t("aftercare.importantHeading")}
              </h2>
              <div className="overflow-hidden rounded-xl shadow-soft">
                <Image
                  {...cmsImageProps(cms?.infoImage, aftercareImg, 600)}
                  alt="Tattoo aftercare"
                  className="w-full h-auto object-cover"
                  sizes="300px"
                />
              </div>
            </FadeIn>

            {/* Right: important information paragraphs */}
            <div className="flex flex-col gap-6">
              <FadeIn delay={0.1}>
                <div className="flex flex-col gap-4">
                  {importantInfo.map((text: string, i: number) => (
                    <p key={i} className="flex items-start gap-3 text-ink/90 text-[15px] leading-relaxed">
                      <span className="text-sage/60 shrink-0 mt-[3px]">—</span>
                      {text}
                    </p>
                  ))}
                </div>
              </FadeIn>

              <FadeIn delay={0.2}>
                <h3
                  className="text-sage mb-5"
                  style={{ fontFamily: "var(--font-cormorant), serif", fontWeight: 600, fontSize: "1.35rem", letterSpacing: "0.01em" }}
                >
                  {t("aftercare.avoidHeading")}
                </h3>
                <div className="grid grid-cols-2 gap-x-8 gap-y-2">
                  {avoidItems.map((item: string) => (
                    <div key={item} className="flex items-start gap-2 text-ink/90 text-[14px]">
                      <span className="text-sage/50 shrink-0 mt-1">✕</span>
                      {item}
                    </div>
                  ))}
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* ── Client Declaration ── */}
      <section className="bg-white py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-6">
          <FadeIn className="mb-10">
            <h2
              className="text-sage leading-[1.05]"
              style={{ fontFamily: "var(--font-androgy), serif", fontWeight: "normal", fontSize: "clamp(2rem, 4.5vw, 3.5rem)" }}
            >
              {t("aftercare.declarationHeading")}
            </h2>
            <div className="mt-3 h-px w-20 bg-sage/30" />
          </FadeIn>

          <FadeInStagger className="flex flex-col gap-4" stagger={0.07}>
            {clientDeclaration.map((text: string, i: number) => (
              <FadeInItem key={i}>
                <div className="flex items-start gap-4 py-4 border-b border-sage/10 last:border-0">
                  <span className="w-2 h-2 rounded-full bg-sage/50 shrink-0 mt-[6px]" />
                  <p className="text-ink/90 text-[15px] leading-relaxed">{text}</p>
                </div>
              </FadeInItem>
            ))}
          </FadeInStagger>
        </div>
      </section>

      {/* ── Day Session Schedule ── */}
      <section className="bg-bone py-16 md:py-24">
        <div className="max-w-3xl mx-auto px-6">
          <FadeIn className="text-center mb-12">
            <h2
              className="text-sage leading-none"
              style={{ fontFamily: "var(--font-androgy), serif", fontWeight: "normal", fontSize: "clamp(2rem, 4.5vw, 3.5rem)" }}
            >
              {t("aftercare.scheduleHeading")}
            </h2>
            <div className="mt-4 mx-auto h-px w-20 bg-sage/30" />
            <p className="mt-4 text-ink/90 text-[14px]">{t("aftercare.scheduleIntro")}</p>
          </FadeIn>

          <FadeInStagger className="flex flex-col" stagger={0.08}>
            {schedule.map((item, i) => (
              <FadeInItem key={i}>
                <div className={`flex gap-6 items-start py-5 ${i < schedule.length - 1 ? "border-b border-sage/10" : ""}`}>
                  <span
                    className="shrink-0 text-sage w-28 text-right leading-tight"
                    style={{ fontFamily: "var(--font-androgy), serif", fontSize: "1rem" }}
                  >
                    {item.time}
                  </span>
                  <div className="flex items-start gap-3 pt-0.5">
                    <span className="shrink-0 w-1.5 h-1.5 rounded-full bg-sage/40 mt-[6px]" />
                    <p className="text-ink/90 text-[15px] leading-relaxed">{item.note}</p>
                  </div>
                </div>
              </FadeInItem>
            ))}
          </FadeInStagger>
        </div>
      </section>

      {/* ── How to Get There ── */}
      <section className="bg-white py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-6">
          <FadeIn className="mb-10">
            <h2
              className="text-sage leading-none"
              style={{ fontFamily: "var(--font-androgy), serif", fontWeight: "normal", fontSize: "clamp(2rem, 4.5vw, 3.5rem)" }}
            >
              {t("aftercare.gettingThereHeading")}
            </h2>
            <div className="mt-3 h-px w-20 bg-sage/30" />
          </FadeIn>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
            <FadeIn>
              <h3
                className="text-sage mb-3"
                style={{ fontFamily: "var(--font-cormorant), serif", fontWeight: 600, fontSize: "1.35rem" }}
              >
                {settings.studio}
              </h3>
              <address className="not-italic text-ink/90 text-[15px] leading-relaxed mb-5">
                {settings.addressLine1}<br />
                {settings.addressLine2}, {settings.addressLine3}<br />
                {t("aftercare.country")}
              </address>
              <p className="text-ink/90 text-[15px] leading-relaxed mb-4">
                {t("aftercare.gettingThereText")}
              </p>
              <a
                href={`https://maps.google.com/maps?q=${encodeURIComponent(settings.mapsQuery)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block text-[11px] tracking-[0.22em] uppercase text-sage border-b border-sage/40 pb-px hover:border-sage transition-colors"
              >
                {t("aftercare.openMaps")}
              </a>
            </FadeIn>

            <FadeIn delay={0.15}>
              <div className="bg-sage/8 border border-sage/15 rounded-xl p-6 md:p-8">
                <p className="text-ink/90 text-[15px] mb-3">{t("aftercare.carHeading")}</p>
                <p className="text-ink/90 text-[15px] leading-relaxed mb-5">
                  {t("aftercare.carText")}
                </p>
                <address className="not-italic text-ink/90 text-[14px] leading-relaxed whitespace-pre-line">
                  {t("aftercare.parkingAddress")}
                </address>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ── Questions ── */}
      <section className="bg-bone py-12 md:py-16 border-t border-sage/10">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <FadeIn>
            <p className="text-ink/90 text-[15px] leading-relaxed">
              {t("aftercare.questions")}{" "}
              <a
                href={settings.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sage underline underline-offset-2 hover:text-sage-dark transition-colors"
              >
                {t("aftercare.questionsLink")}
              </a>
              .
            </p>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
