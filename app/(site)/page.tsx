"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useLocale } from "@/lib/i18n";

import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import StudioSection from "@/components/StudioSection";
import PortfolioSection from "@/components/PortfolioSection";
import InformationSection from "@/components/InformationSection";

const ease = [0.22, 1, 0.36, 1] as const;

export default function HomePage() {
  const { t } = useLocale();

  return (
    <>
      <HeroSection />

      <AboutSection showPainting={false} />
      <StudioSection />
      <PortfolioSection />
      <InformationSection />

      {/* Terms & Conditions highlight */}
      <section className="bg-white border-t border-sage/10">
        <div className="max-w-3xl mx-auto px-6 py-12 md:py-16 text-center">
          <motion.p
            className="text-ink/90 text-[15px] mb-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            {t("home.importantHeading")}
          </motion.p>
          <motion.h2
            className="text-sage leading-tight mb-4"
            style={{ fontFamily: "var(--font-androgy), serif", fontWeight: "normal", fontSize: "clamp(1.8rem, 4vw, 3rem)" }}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease }}
          >
            {t("home.termsHeading")}
          </motion.h2>
          <motion.p
            className="text-ink/90 text-[15px] leading-relaxed max-w-lg mx-auto mb-7"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, ease, delay: 0.1 }}
          >
            {t("home.termsText")}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease, delay: 0.2 }}
          >
            <Link
              href="/information/terms"
              className="inline-block bg-sage text-white text-[11px] tracking-[0.28em] uppercase px-8 py-3.5 rounded-md hover:bg-sage-dark transition-colors"
            >
              {t("home.termsLink")}
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
