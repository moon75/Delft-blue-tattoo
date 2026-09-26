"use client";

import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, useCallback } from "react";
import { useLocale } from "@/lib/i18n";
import { contact } from "@/lib/contact";
import { sanityClient } from "@/lib/sanity";
import { urlFor } from "@/lib/sanityImage";
import { flashPhotos } from "@/lib/flashPhotos";

type FlashDesign = { _id: string; title: string; image: any };
type GalleryItem = { key: string; thumb: any; full: any; alt: string; unoptimized?: boolean };

const ease = [0.22, 1, 0.36, 1] as const;
const PAGE_SIZE = 12;

export default function FlashPage() {
  const { t } = useLocale();
  const [designs, setDesigns] = useState<FlashDesign[]>([]);
  const [active, setActive] = useState<number | null>(null);
  const [visible, setVisible] = useState(PAGE_SIZE);

  useEffect(() => {
    sanityClient
      .fetch<FlashDesign[]>(`*[_type == "flashDesign" && defined(image.asset)] | order(order asc) { _id, title, image }`)
      .then(setDesigns)
      .catch(() => {});
  }, []);

  // Flash designs from the Studio; the built-in photos until the first ones are added
  const items: GalleryItem[] = designs.length
    ? designs.map((d) => ({
        key: d._id,
        thumb: urlFor(d.image).width(700).auto("format").url(),
        full: urlFor(d.image).width(1400).auto("format").url(),
        alt: d.title,
        unoptimized: true,
      }))
    : flashPhotos.map((photo, i) => ({
        key: photo.src,
        thumb: photo,
        full: photo,
        alt: `${t("flash.designAlt")} ${i + 1}`,
      }));

  const step = useCallback(
    (dir: number) => setActive((i) => (i === null ? i : (i + dir + items.length) % items.length)),
    [items.length]
  );

  useEffect(() => {
    if (active === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [active, step]);

  const current = active === null ? null : items[active];

  return (
    <section className="bg-bone">
      <div className="max-w-4xl mx-auto px-6 py-16 md:py-24">
        <motion.h1
          className="text-sage leading-none"
          style={{ fontFamily: "var(--font-androgy), serif", fontWeight: "normal", fontSize: "clamp(3rem, 7vw, 5rem)" }}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease }}
        >
          {t("flash.heading")}
        </motion.h1>
        <div className="mt-3 h-px w-20 bg-sage/30" />

        <div className="mt-10 space-y-5 text-ink/90 text-base md:text-[17px] leading-relaxed font-sans">
          <p>{t("flash.p1")}</p>
          <p>{t("flash.p2")}</p>
          <p>{t("flash.p3")}</p>
          <p className="bg-white border border-sage/15 rounded-xl p-5 md:p-6 text-ink/90">
            <strong className="font-semibold text-sage">{t("flash.warningLabel")}</strong>
            {t("flash.warning")}
          </p>
        </div>

        <div className="mt-8">
          <a
            href={contact.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-sage text-white text-[11px] tracking-[0.28em] uppercase px-8 py-3.5 rounded-md hover:bg-sage-dark transition-colors"
          >
            {t("cta.whatsappLong")}
          </a>
        </div>

        <div className="mt-12 grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-5">
          {items.slice(0, visible).map((item, i) => (
            <motion.button
              key={item.key}
              type="button"
              onClick={() => setActive(i)}
              className="group relative aspect-[2480/2646] overflow-hidden rounded-2xl shadow-soft bg-white cursor-zoom-in focus:outline-none focus-visible:ring-2 focus-visible:ring-sage"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -40px 0px" }}
              transition={{ duration: 0.6, ease, delay: (i % 3) * 0.08 }}
            >
              <Image
                src={item.thumb}
                alt={item.alt}
                fill
                unoptimized={item.unoptimized}
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                sizes="(max-width: 768px) 50vw, 300px"
              />
            </motion.button>
          ))}
        </div>

        {visible < items.length && (
          <div className="mt-10 flex flex-col items-center gap-3">
            <button
              type="button"
              onClick={() => setVisible((v) => v + PAGE_SIZE)}
              className="inline-block border border-sage text-sage text-[11px] tracking-[0.28em] uppercase px-8 py-3.5 rounded-md hover:bg-sage hover:text-white transition-colors"
            >
              {t("flash.showMore")}
            </button>
            <p className="text-xs text-ink/60 font-sans">
              {t("flash.showing").replace("{shown}", String(visible)).replace("{total}", String(items.length))}
            </p>
          </div>
        )}
      </div>

      <AnimatePresence>
        {current && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-ink/85 p-4 md:p-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setActive(null)}
            role="dialog"
            aria-modal="true"
            aria-label={current.alt}
          >
            <div className="relative w-full max-w-2xl aspect-[2480/2646]" onClick={(e) => e.stopPropagation()}>
              <Image
                src={current.full}
                alt={current.alt}
                fill
                unoptimized={current.unoptimized}
                className="object-contain rounded-xl"
                sizes="(max-width: 768px) 100vw, 672px"
                priority
              />
            </div>
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); step(-1); }}
              aria-label={t("flash.previous")}
              className="absolute left-2 md:left-6 top-1/2 -translate-y-1/2 h-11 w-11 rounded-full bg-white/90 text-sage text-2xl leading-none hover:bg-white"
            >
              ‹
            </button>
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); step(1); }}
              aria-label={t("flash.next")}
              className="absolute right-2 md:right-6 top-1/2 -translate-y-1/2 h-11 w-11 rounded-full bg-white/90 text-sage text-2xl leading-none hover:bg-white"
            >
              ›
            </button>
            <button
              type="button"
              onClick={() => setActive(null)}
              className="absolute top-4 right-4 text-[11px] tracking-[0.3em] uppercase text-white/90 hover:text-white"
            >
              {t("menu.close")}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
