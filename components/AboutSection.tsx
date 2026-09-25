"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import limeTattoo from "@/src/assets/images/stock-3.jpg";
import dogsTattoo from "@/src/assets/images/stock-4.jpg";
import paintingImg1 from "@/src/assets/images/stock-1.jpg";
import paintingImg2 from "@/src/assets/images/stock-2.jpg";
import paintingImg3 from "@/src/assets/images/stock-3.jpg";
import paintingImg4 from "@/src/assets/images/stock-4.jpg";
import paintingImg5 from "@/src/assets/images/stock-5.jpg";
import paintingImg6 from "@/src/assets/images/stock-6.jpg";
import { useLocale } from "@/lib/i18n";
import { sanityClient } from "@/lib/sanity";
import { urlFor } from "@/lib/sanityImage";

const ease = [0.22, 1, 0.36, 1] as const;
const paintingGallery = [paintingImg1, paintingImg2, paintingImg3, paintingImg4, paintingImg5, paintingImg6];

export default function AboutSection({ showPainting = true }: { showPainting?: boolean }) {
  const { t, locale } = useLocale();
  const [cms, setCms] = useState<any>(null);

  useEffect(() => {
    sanityClient.fetch(`*[_type == "aboutSection"][0]`).then(setCms).catch(() => {});
  }, []);

  const lang = locale === "nl" ? "nl" : "en";
  const p1 = cms ? cms[`p1_${lang}`] : t("about.p1");
  const p2 = cms ? cms[`p2_${lang}`] : t("about.p2");
  const p3 = cms ? cms[`p3_${lang}`] : t("about.p3");
  const p4 = cms ? cms[`p4_${lang}`] : t("about.p4");
  const heading = cms ? cms[`heading_${lang}`] : t("about.heading");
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
                <img src={img1Url} alt="Placeholder image" className="w-full h-full object-cover" />
              ) : (
                <Image src={limeTattoo} alt="Placeholder image" fill className="object-cover" sizes="(max-width: 1024px) 50vw, 25vw" />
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
                <img src={img2Url} alt="Placeholder image" className="w-full h-full object-cover" />
              ) : (
                <Image src={dogsTattoo} alt="Placeholder image" fill className="object-cover" sizes="(max-width: 1024px) 50vw, 25vw" />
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
            </div>

            <div className="mt-12 grid grid-cols-2 md:grid-cols-3 gap-4">
              {paintingGallery.map((img, i) => (
                <motion.div
                  key={i}
                  className="relative aspect-[3/4] overflow-hidden rounded-2xl shadow-soft"
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, ease, delay: (i % 3) * 0.1 }}
                >
                  <Image src={img} alt="Placeholder image" fill className="object-cover" sizes="(max-width: 768px) 50vw, 33vw" />
                </motion.div>
              ))}
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
