"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { useLocale } from "@/lib/i18n";
import { sanityClient } from "@/lib/sanity";
import { urlFor } from "@/lib/sanityImage";

const ease = [0.22, 1, 0.36, 1] as const;

type Artist = {
  _key: string;
  name?: string;
  image?: any;
  caption_en?: string;
  caption_nl?: string;
  url?: string;
};

// "About the studio" on the home page. Everything comes from the Studio document
// "About the studio"; the section stays hidden until it has a photo or a description.
export default function StudioSection() {
  const { t, locale } = useLocale();
  const [cms, setCms] = useState<any>(null);

  useEffect(() => {
    sanityClient.fetch(`*[_type == "studioSection"][0]`).then(setCms).catch(() => {});
  }, []);

  const lang = locale === "nl" ? "nl" : "en";
  const text: string = cms?.[`text_${lang}`] || cms?.text_en || "";
  const artists: Artist[] = (cms?.artists ?? []).filter((a: Artist) => a?.image?.asset);
  if (!cms || cms.show === false || (!cms.image?.asset && !text && !artists.length)) return null;

  const heading = cms[`heading_${lang}`] || t("studio.heading");
  const artistsHeading = cms[`artistsHeading_${lang}`] || t("studio.artistsHeading");
  const imageUrl = cms.image?.asset ? urlFor(cms.image).width(1400).auto("format").url() : null;

  return (
    <section className="bg-white border-t border-sage/10">
      <div className="px-6 py-16 md:py-24 max-w-6xl mx-auto">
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
        <div className="mt-3 h-px w-20 bg-sage/30" />

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          {imageUrl && (
            <motion.div
              className="overflow-hidden rounded-2xl shadow-soft"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease }}
            >
              <img src={imageUrl} alt={cms.image.alt || heading} className="w-full h-auto object-cover" loading="lazy" />
            </motion.div>
          )}
          {text && (
            <div className="space-y-5 text-ink/90 text-base md:text-[17px] leading-relaxed font-sans">
              {text.split(/\n\s*\n/).map((p, i) => (
                <motion.p
                  key={i}
                  className="whitespace-pre-line"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.6, ease, delay: i * 0.12 }}
                >
                  {p}
                </motion.p>
              ))}
            </div>
          )}
        </div>

        {artists.length > 0 && (
          <div className="mt-20 md:mt-24">
            <motion.h3
              style={{ fontFamily: "var(--font-androgy), serif", fontWeight: "normal", fontSize: "clamp(2rem, 4.5vw, 3.2rem)" }}
              className="text-sage leading-none"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease }}
            >
              {artistsHeading}
            </motion.h3>
            <div className="mt-3 h-px w-20 bg-sage/30" />

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {artists.map((artist, i) => {
                const caption = artist[`caption_${lang}`] || artist.caption_en;
                const card = (
                  <>
                    <div className="relative aspect-[3/4] overflow-hidden rounded-2xl shadow-soft">
                      <img
                        src={urlFor(artist.image).width(700).height(933).fit("crop").auto("format").url()}
                        alt={artist.name || ""}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        loading="lazy"
                      />
                    </div>
                    <p
                      className="mt-4 text-sage"
                      style={{ fontFamily: "var(--font-cormorant), serif", fontWeight: 600, fontSize: "1.35rem" }}
                    >
                      {artist.name}
                    </p>
                    {caption && <p className="text-ink/80 text-[14px]">{caption}</p>}
                    {artist.url && (
                      <span className="mt-2 inline-block text-[11px] tracking-[0.22em] uppercase text-sage border-b border-sage/40 pb-px group-hover:border-sage transition-colors">
                        {t("studio.viewPortfolio")} →
                      </span>
                    )}
                  </>
                );
                return (
                  <motion.div
                    key={artist._key}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, ease, delay: (i % 3) * 0.1 }}
                  >
                    {artist.url ? (
                      <a href={artist.url} target="_blank" rel="noopener noreferrer" className="group block">
                        {card}
                      </a>
                    ) : (
                      <div className="group">{card}</div>
                    )}
                  </motion.div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
