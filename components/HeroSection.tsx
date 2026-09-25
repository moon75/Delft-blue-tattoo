"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { sanityClient } from "@/lib/sanity";
import { urlFor } from "@/lib/sanityImage";
import { useLocale } from "@/lib/i18n";
import heroImage from "@/src/assets/photos/home/delft-blue-tattoo-delft-homepage-01.jpg";

const ease = [0.22, 1, 0.36, 1] as const;

export default function HeroSection() {
  const { t, locale } = useLocale();
  const [heroUrl, setHeroUrl] = useState<string | null>(null);
  const [cmsTagline, setCmsTagline] = useState<Record<string, string>>({});

  useEffect(() => {
    sanityClient
      .fetch<{ heroImage: any; heroTagline_en?: string; heroTagline_nl?: string }>(
        `*[_type == "siteSettings"][0]{ heroImage, heroTagline_en, heroTagline_nl }`
      )
      .then((data) => {
        setCmsTagline({ en: data?.heroTagline_en ?? "", nl: data?.heroTagline_nl ?? "" });
        if (data?.heroImage) {
          setHeroUrl(urlFor(data.heroImage).width(2000).auto("format").url());
        }
      })
      .catch(() => {});
  }, []);

  return (
    <section style={{ background: "linear-gradient(to bottom, #E9ECF3 0%, #E9ECF3 55%, #ffffff 55%, #ffffff 100%)" }}>
      <div className="px-6 pt-8 md:pt-10 pb-8 md:pb-10 max-w-5xl mx-auto">
        <motion.h1
          className="text-center font-androgy leading-[1] tracking-tight text-sage"
          style={{ fontSize: "clamp(2.2rem, 8vw, 4.5rem)" }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease, delay: 0.15 }}
        >
          Delft Blue Tattoo
        </motion.h1>

        <motion.p
          className="mt-2 md:mt-3 text-center text-sage/80 italic"
          style={{ fontFamily: "var(--font-cormorant), serif", fontSize: "clamp(1.05rem, 2.2vw, 1.4rem)", letterSpacing: "0.02em" }}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease, delay: 0.3 }}
        >
          {cmsTagline[locale] || t("heroTagline")}
        </motion.p>

        <motion.div
          className="mt-4 md:mt-6 mx-auto overflow-hidden shadow-soft relative"
          style={{ width: "calc(100% - 10px)", aspectRatio: "2975/1587" }}
          initial={{ opacity: 0, y: 30, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, ease, delay: 0.35 }}
        >
          {heroUrl ? (
            <img
              src={heroUrl}
              alt="Delft Blue floral tattoo on a forearm beside a canal in Delft"
              className="w-full h-full object-cover"
            />
          ) : (
            <Image
              src={heroImage}
              alt="Delft Blue floral tattoo on a forearm beside a canal in Delft"
              priority
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 1024px, 100vw"
            />
          )}
        </motion.div>
      </div>
    </section>
  );
}
