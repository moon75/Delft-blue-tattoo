"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import artistPortrait from "@/src/assets/photos/about/delft-blue-tattoo-artist-delft-02.jpg";
import artistAtWork from "@/src/assets/photos/about/delft-blue-tattoo-artist-delft-01.jpg";
import painting1 from "@/src/assets/photos/painting/delft-blue-painting-09.jpg";
import painting2 from "@/src/assets/photos/painting/blue-white-porcelain-painting-03.jpg";
import painting3 from "@/src/assets/photos/painting/delft-blue-painting-21.jpg";
import painting4 from "@/src/assets/photos/painting/delft-blue-painting-29.jpg";
import painting5 from "@/src/assets/photos/painting/delftware-painting-22.jpg";
import painting6 from "@/src/assets/photos/painting/delft-blue-painting-25.jpg";
import painting7 from "@/src/assets/photos/painting/delft-blue-ceramic-art-28.jpg";
import painting8 from "@/src/assets/photos/painting/blue-white-porcelain-painting-11.jpg";
import painting9 from "@/src/assets/photos/painting/delftware-painting-30.jpg";
import { useLocale } from "@/lib/i18n";
import { sanityClient } from "@/lib/sanity";
import { urlFor } from "@/lib/sanityImage";

const ease = [0.22, 1, 0.36, 1] as const;
const paintingGallery = [
  { img: painting1, alt: "Lydia hand-painting a Delft Blue plate" },
  { img: painting2, alt: "Hand-painted Delft Blue plate of Girl with a Pearl Earring" },
  { img: painting3, alt: "Delft Blue ginger jar with a painted cat" },
  { img: painting4, alt: "Delft Blue plate with a painted peacock" },
  { img: painting5, alt: "Girl with a Pearl Earring plate in progress" },
  { img: painting6, alt: "Delft Blue windmill plates being painted" },
  { img: painting7, alt: "Hand-painted Delft Blue tile with a cow" },
  { img: painting8, alt: "Hand-painted Delft Blue floral board" },
  { img: painting9, alt: "Hand-painted Delft Blue tray" },
];

export default function AboutSection({ showPainting = true }: { showPainting?: boolean }) {
  const { t, locale } = useLocale();
  const [cms, setCms] = useState<any>(null);

  useEffect(() => {
    sanityClient.fetch(`*[_type == "aboutSection"][0]`).then(setCms).catch(() => {});
  }, []);

  const lang = locale === "nl" ? "nl" : "en";
  // Each field falls back to the built-in text, so an empty CMS field never blanks the page.
  const field = (name: string) => cms?.[`${name}_${lang}`] || t(`about.${name}`);
  const [p1, p2, p3, p4, heading] = ["p1", "p2", "p3", "p4", "heading"].map(field);
  const gallery = cms?.paintingGallery?.length
    ? cms.paintingGallery
        .filter((item: any) => item?.asset)
        .map((item: any) => ({ img: urlFor(item).width(700).auto("format").url(), alt: item.alt || t("painting.heading") }))
    : paintingGallery;
  const img1Url = cms?.image1 ? urlFor(cms.image1).width(600).auto("format").url() : null;
  const img2Url = cms?.image2 ? urlFor(cms.image2).width(600).auto("format").url() : null;

  return (
    <section className="bg-bone">
      <div className="px-6 py-16 md:py-24 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* Right: heading + text */}
          <div className="flex flex-col justify-center gap-8">
            <motion.h2
              style={{ fontFamily: "var(--font-androgy), serif", fontWeight: "normal", fontSize: "clamp(3rem, 7vw, 5rem)" }}
              className="text-sage leading-none"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease }}
            >
              {heading}
            </motion.h2>

            <div className="space-y-5 text-ink/90 text-base md:text-[17px] leading-relaxed font-sans">
              {[p1, p2, p3, p4].filter(Boolean).map((p, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.6, ease, delay: i * 0.12 }}
                >
                  {p}
                </motion.p>
              ))}
            </div>
          </div>


          {/* Left: two tattoo images */}
          <div className="grid grid-cols-2 gap-4">
            <motion.div
              className="relative aspect-[3/4] overflow-hidden rounded-2xl shadow-soft"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease }}
            >
              {img1Url ? (
                <img src={img1Url} alt="Lydia Szubert, Delft Blue tattoo artist" className="w-full h-full object-cover" />
              ) : (
                <Image src={artistPortrait} alt="Lydia Szubert, Delft Blue tattoo artist" fill className="object-cover object-top" sizes="(max-width: 1024px) 50vw, 25vw" />
              )}
            </motion.div>

            <motion.div
              className="relative aspect-[3/4] overflow-hidden rounded-2xl shadow-soft mt-10"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease, delay: 0.15 }}
            >
              {img2Url ? (
                <img src={img2Url} alt="Lydia tattooing a Delft Blue design" className="w-full h-full object-cover" />
              ) : (
                <Image src={artistAtWork} alt="Lydia tattooing a Delft Blue design" fill className="object-cover object-[60%_center]" sizes="(max-width: 1024px) 50vw, 25vw" />
              )}
            </motion.div>
          </div>

        </div>

        {/* Painting Delft Blue */}
        {showPainting && (
          <div className="mt-24 md:mt-32">
            <motion.h2
              style={{ fontFamily: "var(--font-androgy), serif", fontWeight: "normal", fontSize: "clamp(3rem, 7vw, 5rem)" }}
              className="text-sage leading-none"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease }}
            >
              {t("painting.heading")}
            </motion.h2>
            <div className="mt-3 h-px w-20 bg-sage/30" />

            <div className="mt-10 space-y-5 text-ink/90 text-base md:text-[17px] leading-relaxed font-sans max-w-3xl">
              <p>{t("painting.p1")}</p>
              <p>{t("painting.p2")}</p>
              <p>{t("painting.p3")}</p>
              <Link
                href="/portfolio?cat=painting"
                className="inline-block text-[11px] tracking-[0.28em] uppercase text-sage border-b border-sage/40 pb-px hover:border-sage transition-colors"
              >
                {t("painting.viewAll")} →
              </Link>
            </div>

            <div className="mt-12 grid grid-cols-2 md:grid-cols-3 gap-4">
              {gallery.map(({ img, alt }: { img: string | StaticImageData; alt: string }, i: number) => (
                <motion.div
                  key={i}
                  className="relative aspect-[3/4] overflow-hidden rounded-2xl shadow-soft"
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, ease, delay: (i % 3) * 0.1 }}
                >
                  <Image src={img} alt={alt} fill className="object-cover" sizes="(max-width: 768px) 50vw, 33vw" />
                </motion.div>
              ))}
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
