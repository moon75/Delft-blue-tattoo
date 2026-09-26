"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { useLocale } from "@/lib/i18n";
import { sanityClient } from "@/lib/sanity";
import { urlFor } from "@/lib/sanityImage";

import { featuredPhotos } from "@/lib/portfolioPhotos";

type CategoryKey = "delftBlue" | "delftBlueRealism" | "healed" | "painting";

const staticItems: { img: StaticImageData; alt: string; cat: CategoryKey }[] = featuredPhotos.map((p) => ({
  img: p.src,
  alt: p.alt,
  cat: p.categories[0],
}));

interface SanityItem {
  _id: string;
  alt: string;
  categories: string[];
  featured?: boolean;
  image: any;
}

const categoryOrder: CategoryKey[] = ["delftBlue", "delftBlueRealism", "healed", "painting"];

// One tile per category: its first "Show on home page" photo, else its first photo.
function pickPerCategory(items: SanityItem[]): SanityItem[] {
  const ranked = [...items.filter((i) => i.featured), ...items.filter((i) => !i.featured)];
  return categoryOrder
    .map((cat) => ranked.find((i) => i.categories?.[0] === cat))
    .filter((i): i is SanityItem => i != null);
}

const ease = [0.22, 1, 0.36, 1] as const;

export default function PortfolioSection() {
  const { t } = useLocale();
  const [sanityItems, setSanityItems] = useState<SanityItem[]>([]);

  useEffect(() => {
    sanityClient
      .fetch<SanityItem[]>(
        `*[_type == "portfolioImage" && defined(image)] | order(order asc) { _id, alt, categories, featured, image }`
      )
      .then((data) => setSanityItems(pickPerCategory(data)))
      .catch(() => {});
  }, []);

  const useSanity = sanityItems.length > 0;

  return (
    <section className="bg-white">
      <div className="max-w-6xl mx-auto px-6 py-16 md:py-24">
        <motion.h2
          className="text-center text-sage leading-none mb-10 md:mb-12"
          style={{ fontFamily: "var(--font-androgy), serif", fontWeight: "normal", fontSize: "clamp(2.25rem, 5vw, 4rem)" }}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, ease }}
        >
          {t("portfolio.heading")}
        </motion.h2>

        <motion.div
          className="grid grid-cols-2 sm:grid-cols-4 gap-4 md:gap-6"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
        >
          {useSanity
            ? sanityItems.map((item) => (
                <motion.div
                  key={item._id}
                  variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.55, ease } } }}
                >
                  <Link href={`/portfolio${item.categories?.[0] ? `?cat=${item.categories[0]}` : ""}`} className="group block">
                    <motion.div
                      className="relative overflow-hidden rounded-lg shadow-soft aspect-[3/4] bg-bone"
                      whileHover={{ scale: 1.03 }}
                      transition={{ duration: 0.35, ease: "easeOut" }}
                    >
                      {item.image && (
                        <img
                          src={urlFor(item.image).width(600).auto("format").url()}
                          alt={item.alt}
                          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                          loading="lazy"
                        />
                      )}
                    </motion.div>
                    <p
                      className="mt-3 text-center text-sage leading-tight text-[15px]"
                    >
                      {item.categories?.[0] ? t(`portfolio.categories.${item.categories[0]}`) : ""}
                    </p>
                  </Link>
                </motion.div>
              ))
            : staticItems.map((item) => (
                <motion.div
                  key={item.alt}
                  variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.55, ease } } }}
                >
                  <Link href={`/portfolio?cat=${item.cat}`} className="group block">
                    <motion.div
                      className="relative overflow-hidden rounded-lg shadow-soft aspect-[3/4] bg-bone"
                      whileHover={{ scale: 1.03 }}
                      transition={{ duration: 0.35, ease: "easeOut" }}
                    >
                      <Image
                        src={item.img}
                        alt={item.alt}
                        fill
                        quality={88}
                        className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                        sizes="(min-width: 1024px) 180px, (min-width: 640px) 33vw, 45vw"
                      />
                    </motion.div>
                    <p
                      className="mt-3 text-center text-sage leading-tight text-[15px]"
                    >
                      {t(`portfolio.categories.${item.cat}`)}
                    </p>
                  </Link>
                </motion.div>
              ))}
        </motion.div>

        <motion.div
          className="mt-10 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <Link
            href="/portfolio"
            className="text-[11px] tracking-[0.28em] uppercase text-sage border-b border-sage/40 pb-px hover:border-sage transition-colors"
          >
            {t("home.viewPortfolio")}
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
